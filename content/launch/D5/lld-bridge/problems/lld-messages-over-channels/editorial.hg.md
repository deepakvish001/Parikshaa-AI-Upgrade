## Samasya

**Teen tarah ke messages kisi bhi channel par bhejo, us par bhi jo fail hota hai.**

```text
Input                           Output
10                              mail ravi 12 [water at six]
channel phone sms               yes
channel post mail               sms ravi [URGENT lift is s]
plain note post                 sms ravi [tuck]
urgent alarm phone 3            yes
digest news post 2              yes
send note ravi water at six     1
send alarm ravi lift is stuck   mail asha 26 [bus is late / road is open]
send news asha bus is late      yes
waiting news asha
send news asha road is open
```

Urgent text sms se jaata hai aur wahin kaata jaata hai. Digest doosra text aane par ek mail mein jaata hai.

## Samasya samjho

- 16 characters mein kaatna sms ka niyam hai. Koi message use nahi jaanta.
- Dobara koshish karna urgent messages ka niyam hai. Koi channel use nahi jaanta.
- Message ko safar ke baare mein bas true ya false pata chalta hai.

> **Note:** Messages ek family hain aur channels doosri. Ek field unhe jodta hai, isliye ye bridge hai.

## Hal tak pahuncho

### Example 1: fail hone wale radio par do texts ka digest

Radio do calls kar chuka hai. `fog` rukta hai. `cold` se do ho gaye, to digest `fog / cold` deta hai, aur teesri call kho jaati hai. Dono ruke rehte hain. `sun` se teen hue, aur `fog / cold / sun` chala jaata hai. Ab 0 ruke hain.

**Kyun ye example?** Isse dikhta hai ki list jawab ke baad hi khaali kyun karni hai.

### Brute force

`UrgentSms`, `UrgentMail`, `DigestSms` waghera likho. Teen kinds aur do channels matlab chhe classes, aur radio teen aur jodta hai. Niyam theek karna ho to har copy mein karna padega.

### Optimal

Teen message classes ek `Channel` rakhti hain aur uspar `send` call karti hain. Do channel classes `Wire` rakhti hain. Har niyam ek hi baar likha hai. Digest insaan se texts ka map apne object mein rakhta hai, isliye do digests kabhi nahi milte.

```text
      «interface»                   «interface»        «interface»
        Message     --- has a -->     Channel  ------>    Wire
    send, waiting                      send               put
     ^    ^     ^                    ^   ^   ^
     |    |     |                    |   |   |
  Plain Urgent Digest             Sms  Mail  Radio (the program's)
```

## Code likho

Ek `DigestMessage` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(length) for a send hai aur extra space O(waiting texts) hai.

Aam galti: Channel ke jawab se pehle digest khaali kar dena, ya jawab dekhna hi nahi. Sms aur mail par kisi ko pata nahi chalta, kyunki wo kabhi fail nahi hote.

**Kya aur kab message ko tay karne do, kaise channel ko.**
