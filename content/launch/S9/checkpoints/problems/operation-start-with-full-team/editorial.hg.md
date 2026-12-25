## Samasya

**Wo pehla minute nikaalo jahan se d minute tak kam se kam p surgeons aur q anaesthetists maujood rahein.**

```text
Input     Output
3 1 1 8   4
S 2 7
A 4 20
S 7 15
```

Sample 1 me team minute 4 par poori hoti hai. Minute 7 par ek surgeon jaata hai aur usi waqt doosra aata hai, to kuch nahi tootta. 4 se 15 wala stretch kaafi lamba hai, aur jawab 4 hai.

## Samasya samjho

- Doctor minute `l` se gina jaata hai aur minute `r` par nahi gina jaata.
- Operation ke alag hisson me alag doctors ho sakte hain.
- Start tabhi ho sakta hai jab agle poore `d` minute team poori ho.

> **Note:** Ek hi minute ke events saath lagane chahiye, warna handover gap jaisa dikhta hai.

## Hal tak pahuncho

### Example 1: do surgeons ke beech handover

Ek anaesthetist 0 se 10, ek surgeon 0 se 4 aur doosra 4 se 10 tak, aur d 9 hai. Minute 4 par surgeons ki ginti ek saath ghat-ti aur badhti hai aur 1 hi rehti hai. To stretch 0 se 10 tak hai, aur jawab 0 hai.

**Kyun ye example?** Jo program jaane wala event pehle padhta hai, use ek pal ke liye zero surgeon dikhte hain aur stretch do tukdon me toot jaata hai.

### Brute force

Har arrival time ko start maan kar agle d minute ke har badlav par doctors gino. 30000 slots par isme billions steps lagte hain.

### Optimal

Ginti sirf tab badalti hai jab koi aata ya jaata hai. Har slot ke do events banao aur time se sort karo. Times par chalo: us time ke saare events lagao, phir poocho ki team poori hai ya nahi. Accha stretch shuru ho to uska pehla minute yaad rakho. Jab wo khatam ho, uski lambai abhi ka time minus wo minute hai; agar ye kam se kam d hai, to wahi pehla minute jawab hai. Aakhir me saare doctors chale jaate hain, to har stretch band hota hai.

## Code likho

Input padho, `earliestStart` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:operation-start-with-full-team-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: har event par stretch dobara shuru karna, jabki team poori hi thi.

**Sweep me ek pal ke saare badlav khatam karo, phir us pal ko jaancho.**
