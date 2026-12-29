## Samasya

**Har message har group tak pahunchao, aur tries, rukna aur chhodna har group ke liye alag gino.**

```text
Input                  Output
9                      yes
new 2 same 5           1
sub orders shop        1 tea
pub orders tea         yes
poll orders shop 1     -
fail orders shop 1 2   1 tea
poll orders shop 6     dead orders shop 1 tea
poll orders shop 7     yes
fail orders shop 1 8   0
pending orders shop
```

1 wali try 2 par fail hoti hai aur niyam 5 seconds kehta hai, isliye 6 jaldi hai aur 7 sahi. Do tries allowed thi, isliye doosri fail dead box mein khatam hoti hai.

## Samasya samjho

- Message ek pakki baat hai: id aur text. Sabke liye wahi hai.
- Group us message ke saath kahan tak pahuncha, ye alag cheez hai aur badalti rehti hai.
- Har group mein message ya ruka hai, ya bahar hai, ya ja chuka hai.

> **Note:** Kitna rukna hai aur dead messages ka kya karna hai, ye program ke faisle hain, bahar se diye hue.

## Hal tak pahuncho

### Example 1: teen messages, aur pehla fail hota hai

Messages 1, 2 aur 3 ruke hain. 1 padha gaya aur 0 par fail hua, 2 seconds rukna hai. 1 par poll 2 deta hai. 2 par poll phir 1 deta hai, 3 se pehle.

**Kyun ye example?** Ruka hua message kisi ko nahi rokta, phir bhi id se apni jagah rakhta hai.

### Brute force

Messages ki ek list, jisme tries, time aur readers ke fields hon. Do groups hue to har field ek map ban jaata hai, aur har method ko poori list dekhni padti hai aur yaad rakhna padta hai ki kaun sa hissa kiska hai.

### Optimal

Topic aur group ki har jodi ke liye ek `Line`, jisme ruki hui aur bahar gayi entries hon. `poll`, `ack` aur `fail` sirf entry ko ek jagah se doosri jagah le jaate hain. `Broker` messages ko number deta hai, line dhoondhta hai, aur retry rule aur dead box se poochta hai.

```text
   Broker --------> «interface» RetryRule  waitAfter(tries)
   |  |   \-------> «interface» DeadBox    take(topic, group, message)
   |  |
   |  | one for each pair of topic and group
   |  v
   |  Line  ------------> Entry ------------> Message
   |  waiting, out  0..*  tries, readyAt      id, text (never change)
   |                                             ^
   +---------------- publish makes --------------+
```

## Code likho

Ek `Broker` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(w) for a poll, w messages waiting in that pair hai aur extra space O(m · g) hai.

Aam galti: Tries ko sabke saanjhe message par ginna. Ek group ke saath sab theek hai. Do hue to ek group ki har fail doosre mein bhi message ko dead ke paas le jaati hai.

**Jo saanjha hai wo badle nahi, aur jo badalta hai uska ek hi maalik ho.**
