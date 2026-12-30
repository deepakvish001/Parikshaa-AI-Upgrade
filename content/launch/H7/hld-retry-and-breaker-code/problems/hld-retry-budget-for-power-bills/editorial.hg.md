## Samasya

**Retry tabhi hone do jab pichhle `window` seconds ke retries usi samay ki first calls ka chhota hissa hon.**

```text
Input       Output
11          a retry
50 1 10     b retry
pay 0 a     c stop
pay 0 b     e stop
pay 1 c     d retry
pay 1 d
fail 2 a
fail 2 b
fail 3 c
pay 3 e
fail 10 e
fail 12 d
```

Chaar calls 50% par itne hi retries deti hain jitne `a` aur `b` le lete hain, isliye `c` mana. 12 par ek ko chhod saari calls aur dono retries purane hain, aur spare wala retry `d` ko milta hai.

## Samasya samjho

- Budget poore app ka hai, ek payment ka nahi. Bank ko sirf jod mehsoos hota hai.
- `spare` shaant ghanton me kaam aata hai, jab thodi si calls ka hissa neeche round hokar 0 ho jaata.
- Calls bhi window se nikalti hain, isliye allowed ginti tab bhi gir sakti hai jab kuch bheja na jaaye.

> **Note:** Calls agar retries se pehle purani ho jaayein, to `used` allowed ginti se upar ho sakta hai. Tab jawab bas `False` hai.

## Hal tak pahuncho

### Example 1: ek aam minute aur ek bura minute

10%, `spare` 0 aur window me 200 first calls lo. Aam din me unme se 4 fail hoti hain, aur saari 4 ko retry milta hai. Ab bank band hai aur saari 200 fail hoti hain: 20 phir bheji jaati hain aur 180 stop. Bank ko 220 calls dikhti hain.

**Kyun ye example?** "Har call 3 baar" wale niyam me usi bank ko usi minute 600 calls dikhti, jab wo sabse kam jhel sakta hai.

### Brute force

Har baat likho aur har sawaal par nayi baatein phir gino. 5000 lines par ek jawab ke liye 5000 tak kadam, aur zyadatar un baaton ko dekhte hain jo phir kabhi ginti me nahi aayengi.

### Optimal

First calls aur retries ke samay alag alag queues me rakho. Samay peeche nahi jaata, isliye sabse purana hamesha aage hai; uski umar `window` ho jaaye to use hatao. Tab lambai hi `calls` aur `used` hai. Retry ko uski queue me tabhi daalo jab ijaazat do.

## Code likho

Ek `RetryBudget` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) per call, on average hai aur extra space O(events in the window) hai.

Aam galti: Retries ko bhi calls me ginna. Ye seedha lagta hai, kyunki wo bank tak jaate to hain. Par tab har retry agle retry ka ek hissa kama leta hai, aur budget sabse zyada tab badhta hai jab bank bimaar ho.

**Retries ko asli maang ke hisse me baandho, to bimaar service par load thoda badhta hai, kai guna kabhi nahi.**
