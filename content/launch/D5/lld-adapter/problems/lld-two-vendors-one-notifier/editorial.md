## Problem

**Make two unlike vendors answer the same four words, and let a desk try them in order.**

```text
Input                  Output
7                      sent
know chat 9000000001   bad-address
add sms                submit:hi:+919000000001 open:9000000001 push:1:hi close:1 submit:hi:+919000000002 open:9000000002
trouble sms busy 1
add chat
alert 9000000001 hi
alert 9000000002 hi
log
```

SMS is busy and chat takes over. The second person makes `submit` answer -1 and `open` throw, and both mean `bad-address`.

## Understand The Problem

- An answer code and a thrown error are two forms of the same news. Behind `Notifier` they become one word.
- A session belongs to the chat adapter. The desk never hears of it.
- The desk needs only the order and the word `sent`.

> **Note:** Turning foreign errors into your own is part of an adapter's work.

## Coming Up With The Solution

### Example 1: a school's rain alert

The desk holds chat, then a letter box. Chat opens session 1, `push` throws `slow-down`, session 1 is closed and the word is `busy`. The desk goes on, the letter box takes the 4 letters of `rain`, and the answer is `sent`.

**Why this example?** The error passes the close on its way out, and the desk sees only a word.

### Brute force

Put both vendors into `alert`, with an `if` on codes and a `catch` in the middle of the loop. It gets long at once, and a third way of sending needs a change in the desk.

### Optimal

`SmsNotifier` makes the list, adds `+91` and maps the number. `ChatNotifier` has two blocks: the inner one closes the session in any case, the outer one maps the error. In C++ a small object closes it when it goes out of scope. `AlertDesk` is then a loop over `Notifier`.

```text
   AlertDesk ----------> «interface» Notifier
   addNotifier     0..*      send(to, text)
   alert                   ^       ^       ^
                           |       |       |
                 SmsNotifier  ChatNotifier  LetterBox (the program's)
                      |            |
                      v            v
                 SmsVendor     ChatVendor
                 submit        open, push, close
                 -1, -2, ...   throws ChatError
```

## Writing The Solution

Make one `AlertDesk`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k) for an alert and the extra space is O(k).

Common mistake: Writing `close` after `push` in one straight line. It works until the first error, and then open sessions pile up at the vendor.

**Whoever opens it closes it, and the caller never learns that it was open.**
