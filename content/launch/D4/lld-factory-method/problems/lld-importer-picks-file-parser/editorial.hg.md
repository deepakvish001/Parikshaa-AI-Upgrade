## Samasya

**File ko uske naam se milte parser se load karo, aur anjaan naamon ka parser subclass ko badalne do.**

```text
Input                             Output
6                                 2
load plain marks.csv 40,,35,      40 35
fields plain marks.csv            1
load plain notes.txt a,b;c        a,b;c
fields plain notes.txt            2
load office team.list ravi;asha   ravi asha
fields office team.list
```

`marks.csv` comma par katti hai, aur chaar mein se do hisse khaali hain, isliye 2 print hota hai. `notes.txt` ki ending pata nahi, isliye plain importer ek field rakhta hai.

## Samasya samjho

- `load` ek baar likha hai aur har importer mein same hai.
- `createParser` endings jaanta hai, `defaultParser` jaanta hai ki unke bina kya karna hai.
- Dono override ho sakte hain, isliye dono ko object ke through hi call karna hai.

> **Note:** `defaultParser` ek chhota factory method hai. Python aur JavaScript mein har method override ho sakta hai; C++ mein use `virtual` hona padta hai.

## Hal tak pahuncho

### Example 1: doosre school ki file

`fees.old` file mein `5;6` hai. `plain` ke liye ye ek field hai, `5;6`. `office` mein wahi `load` chalta hai, sirf `defaultParser` ka jawab alag hai, aur fields `5` aur `6` bante hain.

**Kyun ye example?** Subclass ki ek line se result badla, aur `load` ki ek bhi line copy nahi hui.

### Brute force

`load` ko har importer mein copy karo aur ek line badlo. Aaj output sahi hai. Phir nayi ending har copy mein jodni padegi, aur `audit`, jise program khud likhta hai, use ek aur copy chahiye hogi.

### Optimal

`load` parser `createParser` se leta hai. Wo aakhri dot dhoondhta hai, do endings jaanta hai aur baaki sab `defaultParser` ko deta hai. `OfficeImporter` sirf wahi ek method override karta hai. `AuditImporter` ek ending jodta hai aur baaki ke liye purana method call karta hai.

```text
  Importer --------- uses ---------> «interface» Parser
  load, fields                        parse(content)
  createParser(fileName)               ^          ^
  defaultParser()                      |          |
      ^          ^               SplitParser  WholeParser
      |          |
  OfficeImporter |                    LengthParser
  defaultParser  |                   (the program's)
           AuditImporter (the program's)
           createParser, defaultParser
```

## Code likho

Ek `Importer` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(length) for a load hai aur extra space O(all fields) hai.

Aam galti: Default parser ko constructor mein banana. Tab override kiya method subclass ke taiyaar hone se pehle chalta hai, aur C++ mein subclass wala call hi nahi hota.

**Har faisle ko apna method do, phir subclass sirf wahi ek badal sakti hai.**
