## Samasya

**Har message ko balance par ek baar lagao, worker kisi bhi pal mare.**

```text
Input                       Output
9                           asha 6 ravi 4 refused 1
msg d1 1 add asha 10        asha 5 ravi 5 refused 1
msg d2 1 give asha ravi 4
msg d1 2 give ravi asha 9
work b1
show
msg d2 1 give asha ravi 4
msg d2 2 give asha ravi 1
work
show
```

Crash pehli save se pehle aata hai, isliye message 0 ka koi nishaan nahi aur agla worker use naye ki tarah karta hai. Baad wale repeat ka offset naya hai, par uska number batata hai ki wo purana hai.

## Samasya samjho

- Marne wala worker peeche sirf store chhodta hai. Jo wahan nahi hai, wo hua hi nahi.
- Offset batata hai ki log kitna nipat chuka hai. Wo humare apne crash se bachata hai.
- Desk ka aakhri number desk se bachata hai, jo ek message do baar likh sakta hai.

> **Note:** Iske liye log se koi vaada nahi chahiye. Message kitni bhi baar padha jaaye; kya gina jaayega, ye sirf save tay karti hai.

## Hal tak pahuncho

### Example 1: do saves ke beech crash

`asha` ke paas 10 hain aur wo 4 deti hai. Pehli save balance 6 aur 4 likhti hai, phir offset wali doosri save se pehle worker mar jaata hai. Agla worker wahi message padhta hai, 6 paata hai, aur 4 phir de deta hai: 2 aur 8.

**Kyun ye example?** Dono saves ka kram ulta karna ilaaj nahi hai. Tab offset aage nikal jaata hai, aur 4 coupons kabhi nahi diye jaate.

### Brute force

Har sawaal par pehle message se saare balance nikaalo. Isme offset nahi chahiye aur galti nahi ho sakti, par ek saal baad har sawaal saal bhar ke messages padhta hai.

### Optimal

Offset load karo, wahan ka message padho, aur saare badlaav ek dict me jama karo: agla offset, repeat na ho to desk ka aakhri number, aur dono balance ya refused ki ginti. Phir ek baar save karo. Zyada se zyada 4 naamon ka niyam ek message ke liye theek kaafi hai, aur poore log ko ek save me chhupane nahi deta.

## Code likho

Ek `Worker` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) per message hai aur extra space O(students + desks) in the store hai.

Aam galti: Kaunse messages dekhe, ye worker ki memory me rakhna. Har shaant test me ye chalta hai, aur theek tab khaali hota hai jab chahiye: crash ke baad.

**Asar aur uska saboot ek hi pal me save karo.**
