## Samasya

**Do alag vendors se wahi chaar shabd kahalwao, aur desk ko unhe kram se try karne do.**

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

SMS busy hai aur chat kaam sambhal leta hai. Doosre insaan par `submit` -1 deta hai aur `open` throw karta hai, aur dono ka matlab `bad-address` hai.

## Samasya samjho

- Jawab wala code aur throw kiya error ek hi khabar ke do roop hain. `Notifier` ke peeche wo ek shabd ban jaate hain.
- Session chat adapter ka hai. Desk uske baare mein kabhi nahi sunta.
- Desk ko sirf kram aur `sent` shabd chahiye.

> **Note:** Doosron ke errors ko apne shabdon mein badalna adapter ke kaam ka hissa hai.

## Hal tak pahuncho

### Example 1: school ka baarish wala alert

Desk mein chat hai, phir letter box. Chat session 1 kholta hai, `push` `slow-down` throw karta hai, session 1 close hota hai aur shabd `busy` hai. Desk aage badhta hai, letter box `rain` ke 4 letters le leta hai, aur jawab `sent` hai.

**Kyun ye example?** Error bahar jaate hue close se guzarta hai, aur desk ko sirf shabd dikhta hai.

### Brute force

Dono vendors ko `alert` mein daal do, codes par `if` aur loop ke beech mein `catch`. Wo turant lamba ho jaata hai, aur bhejne ka teesra tareeka desk ko phir badalwata hai.

### Optimal

`SmsNotifier` list banata hai, `+91` jodta hai aur number ko shabd banata hai. `ChatNotifier` mein do block hain: andar wala har haal mein session close karta hai, bahar wala error ko shabd banata hai. C++ mein ek chhota object scope se nikalte hi close karta hai. Phir `AlertDesk` `Notifier` par ek loop hai.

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

## Code likho

Ek `AlertDesk` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k) for an alert hai aur extra space O(k) hai.

Aam galti: `close` ko `push` ke baad seedhi line mein likhna. Pehle error tak chalta hai, phir vendor ke paas khule sessions jama hote jaate hain.

**Jo kholta hai wahi close karta hai, aur caller ko pata bhi nahi chalta ki kuch khula tha.**
