## Samasya

**Conditions ki ek line ko aise objects mein badlo jo kisi bhi order ke liye jawab dein.**

```text
Input                              Output
7                                  yes
rule fest total > 500 and member   no
rule small total < 500             0
set total 620
mark member
check fest
check small
asked
```

620, 500 se zyada hai aur `member` mark laga hai, isliye `fest` ka jawab yes hai. 620, 500 se kam nahi hai, isliye `small` ka jawab no hai.

## Samasya samjho

- Padhna aur poochhna do alag kaam hain. Reader ek baar kaam karta hai, conditions kai baar jawab deti hain.
- `Above`, `Below` aur `Marked` order ko dekhte hain. `Both` sirf do aur conditions ko dekhta hai.
- `Both` khud bhi condition hai, isliye teen hisse matlab `Both` ke andar `Both`.

> **Note:** Chhoti si language jiske sentence objects ka tree ban jaate hain, use Interpreter pattern kehte hain.

## Hal tak pahuncho

### Example 1: free delivery

`near and total > 200 and gift` ban jaata hai `Both(Both(near, total > 200), gift)`. 150 ka order hai jispar `near` mark hai. Andar wala pair `near` poochta hai, haan, phir 150 > 200, nahi. Bahar wala pair wahin ruk jaata hai aur `gift` kabhi nahi poochta.

**Kyun ye example?** Isse dikhta hai ki ek jhootha hissa poora sawaal khatam kar deta hai.

### Brute force

Text rakho aur har sawaal par use phir se todo. Todne ka kaam har baar hota hai, aur jis condition ka text hi nahi hai, jaise program ka `Every`, wo isme aa nahi sakti.

### Optimal

Har tarah ke hisse ko `holds` wali apni class milti hai. `Both` kisi bhi class ki do conditions rakhta hai, isliye tumhare hisse aur program ka `Every` saath chalte hain. Sirf reader jaanta hai ki text kaisa dikhta hai. Naye sign ke liye ek nayi class aur reader mein ek line chahiye.

```text
  ConditionReader ---- makes ---> «interface» Condition <-----+
  read(text)                       holds(order)               |
                                    ^  ^  ^  ^                | first,
            +-----------------------+  |  |  +---------+      | second
            |            +-------------+  |            |      |
          Above        Below           Marked         Both ---+
       name, limit   name, limit        mark

  Every (the program's) is a Condition too.
```

## Code likho

Ek `ConditionReader` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(parts) for a question hai aur extra space O(parts) hai.

Aam galti: Jawab ko condition ke andar rakh lena. Condition ek sawaal hai, aur agli baar poochhne se pehle order badal sakta hai.

**Sentence ko ek baar padhkar objects banao, phir objects se poocho.**
