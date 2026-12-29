## Samasya

**Har group ke messages ko number do, sahi phones par bhejo, aur har samay jaano ki kis member ka kya chhoota hai.**

```text
Input                      Output
13                         lift 1
join lift asha               to ravi lift 1 stuck
join lift ravi             lift 1
online ravi                lift 2
post lift asha m1 stuck      to meena lift 2 coming
post lift asha m1 stuck    meena lift=1
join lift meena            ravi lift=1
post lift ravi m1 coming   asha nothing
got ravi lift 1
online meena
unread meena
unread ravi
read asha lift 9
unread asha
```

Message 1 do baar post hua par ek hi baar rakha gaya. `meena` ke dono marks join par 1 hain, isliye message 2 uska pehla hai. `ravi` ne message 1 ka got bheja, jisse sirf uska got mark badhta hai: message 1 unread rehta hai, aur uska apna message 2 nahi gina jaata.

## Samasya samjho

- Number group se aata hai, kisi phone ki ghadi se nahi, isliye saare members ek hi kram dekhte hain.
- Push ek koshish hai. Wo safal hua, ye sirf phone ka `got` sabit karta hai.
- Got mark network ke kaam ka hai, read mark insaan ke.

> **Note:** Phone ko ek message do baar mil sakta hai, ek baar post par aur ek baar `online` par. Number se wo doosre ko hata sakta hai.

## Hal tak pahuncho

### Example 1: lift me ek phone

`asha` 4, 5 aur 6 post karti hai jab `ravi` lift me online hai. Teeno pushes kho jaate hain, aur server ko pata nahi. Uska phone phir `online` kehta hai aur got mark abhi bhi 3 par hai, isliye 4, 5 aur 6 phir se kram me push hote hain.

**Kyun ye example?** Agar push hi mark ko 6 par le jaata, to ye teeno messages hamesha ke liye kho jaate.

### Brute force

Har message ko har member ke mailbox me copy karo. 40 logon ka group har shabd 40 baar likhta hai, aur retry ya leave par saare boxes saaf karne padte hain.

### Optimal

Har group ki ek list rakho; message n jagah n − 1 par hai. Member do marks ka joda hai, jo `join` par list ki lambai par rakhe jaate hain. `online` got mark se ant tak chalta hai, `unread` read mark se, dono member ke apne posts chhod kar. Group, user aur id se number ka ek dict retries ka jawab deta hai.

## Code likho

Ek `Chat` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(members) per post, O(missed) per online and unread hai aur extra space O(messages + members) hai.

Aam galti: Join ko alag maamla maan kar judne ka samay rakhna aur har jagah extra checks lagana. Aakhri number se shuru hone wala mark sab keh deta hai, aur phir join karna use naya rakh deta hai.

**Message ek baar rakho aur har padhne wale ko ek mark do.**
