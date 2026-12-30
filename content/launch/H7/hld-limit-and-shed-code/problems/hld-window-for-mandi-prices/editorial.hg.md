## Samasya

**Shop ki request tabhi serve karo jab uski pichhli 2 fixed windows ki weighted ginti me uske liye jagah ho.**

```text
Input          Output
12             asha served
4 10           asha served
ask 1 asha     asha left 2
ask 2 asha     asha served
left 2 asha    asha served
ask 15 asha    asha served
ask 15 asha    asha refused
ask 15 asha    bina left 4
ask 15 asha    asha served
left 15 bina   asha refused
ask 20 asha    asha left 1
ask 20 asha
left 25 asha
```

`asha` ki pehli window me 2 requests hain. 15 par unka wazan aadha-aadha hai, isliye 3 aur aati hain aur 4th mana hoti hai. 20 par window badalti hai aur 3 ka poora wazan lagta hai.

## Samasya samjho

- Saari requests ke samay ki list exact hoti, par wo traffic ke saath badhti hai. 2 counts nahi badhte.
- Saadi fixed window sasti hai, par apne border ke aas-paas double burst aane deti hai.
- Estimate aise chalta hai jaise purani requests apni window me barabar faili hon.

> **Note:** Estimate pichhle `window` seconds ki sachchi ginti se thoda alag ho sakta hai. Sirf 2 numbers rakhne ka yahi daam hai.

## Hal tak pahuncho

### Example 1: double burst

`limit` 3 aur `window` 60 lo. Ek shop 58, 59 aur 59 par serve hoti hai. 60 par purana wazan 60 / 60 hai: estimate 3, mana. 79 par wazan 41 / 60 hai, estimate 2.05, mana. 80 par 3 × 40 / 60 = 2 hai, aur 2 + 1 zyada se zyada 3 hai: serve.

**Kyun ye example?** Saada counter 60 par 0 se shuru karta aur 3 seconds ke andar 6 requests serve kar deta.

### Brute force

Har serve hui request ka samay rakho aur har call par phir gino. 2000 requests par ek jawab ke 2000 kadam hain, aur memory traffic ke saath badhti hai.

### Optimal

Har shop ka window number, `prev` aur `cur` rakho. Number 1 badhe to `cur` ab `prev` ban jaata hai; zyada badhe to dono 0. Jagah hai `(limit - cur) * window - prev * weight`, ek poora number. `left` ke liye use `window` se divide karke neeche ko round karo. Request theek tab serve hoti hai jab `left` kam se kam 1 ho, isliye dono methods ka niyam ek hi hai.

## Code likho

Ek `Limit` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) per call hai aur extra space O(shops) hai.

Aam galti: Weighted hisse ko pehle hi neeche round kar dena. Tab 3.1 ko 3 gina jaata hai aur ek request zyada serve hoti hai. Doosri aam galti wo shop hai jo lambe break ke baad aati hai: uska aakhri count purana hai, theek pehle wali window ka nahi.

**Border ko smooth karne ke liye 2 counts aur ek wazan kaafi hain, agar wazan ki tulna exact ho.**
