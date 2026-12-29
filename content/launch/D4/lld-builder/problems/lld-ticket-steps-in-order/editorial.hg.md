## Samasya

**Caller ko kahan se, kahan tak aur din ke kram mein le chalo, phir options khul kar aane do.**

```text
Input                Output
7                    pune goa day 12 seat chair meal none for asha
leave a a pune       not-now
go a a goa
day a a 12
passenger a a asha
seat a a chair
ticket a
ticket b
```

`a` ki har call agli kism ka step deti hai, jab tak `OptionStep` ticket na bana sake. Jagah `b` shuruaat par hai, aur uski class mein `build()` nahi hai.

## Samasya samjho

- Stage kisi field ka number nahi hai. Stage object ki class hai.
- Java aur C++ mein galat kram compile hi nahi hota. Python aur JavaScript mein wo method hota hi nahi.
- Constructor ke baad step mein kabhi likha nahi jaata, isliye use rakh aur share kar sakte hain.

> **Note:** Is shape ko staged builder kehte hain.

## Hal tak pahuncho

### Example 1: ek shuruaat, do safar

surat se chalo aur wo step rakh lo. Usse `goTo("delhi")` ek `DateStep` deta hai aur `goTo("pune")` doosra. Pehle par day 7 se surat se delhi, day 7 banta hai. Doosra abhi bhi apni tareekh ka intezaar karta hai.

**Kyun ye example?** Dono safar ki shuruaat ek hai, aur kisi ko doosre ka pata nahi.

### Brute force

Ek class likho jisme saare methods, ek stage number aur har method mein ek `if` ho. Chalta hai, par editor pehle pal se `build()` dikhata hai aur galti tabhi dikhti hai jab program chalta hai.

### Optimal

Chaar classes likho. Har constructor wo leta hai jo ab tak pata hai, aur har method usse aur apne argument se agla object banata hai. Do cities ki jaanch `goTo` mein hai, jahan pehli baar dono pata hote hain. `passenger` ek aur naam ke saath nayi list banata hai.

```text
  FromStep --leaveFrom--> ToStep --goTo--> DateStep
                                              |
                                              | onDay
                                              v
        seat, meal, passenger  +---------> OptionStep
        (each a new step)      |              |  |
                               +--------------+  | build
                                                 v
                                              Ticket
```

## Code likho

Ek `FromStep` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) for a step with n names hai aur extra space O(n) for a step hai.

Aam galti: `seat` ko step mein likhne dena aur wahi object return karna. Ek chain sahi dikhti hai. Phir ek rakhe hue step se bane do tickets, dono ko aakhri seat mil jaati hai.

**Aage kya aa sakta hai, ye type ko batane do.**
