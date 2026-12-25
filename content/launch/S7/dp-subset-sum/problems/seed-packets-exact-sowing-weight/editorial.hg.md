## Samasya

**Batao ki kuch packets ka weight theek `t` gram ho sakta hai ya nahi.**

```text
Input   Output
3 6     yes
2 5 4
```

Packets 2, 5 aur 4 gram ke hain aur target 6 hai. 2 aur 4 lene se 6 banta hai, to jawab `yes` hai.

## Samasya samjho

- Packet ya to poora liya jata hai ya bilkul nahi.
- Har packet zyada se zyada ek baar lagta hai, chahe do packets ka weight same ho.
- Jawab sirf `yes` ya `no` hai; packets print nahi karne.

> **Note:** Weights chhote poore numbers hain aur `t` zyada se zyada 10^4 hai. Isliye har total ke liye ek box rakh sakte ho.

## Hal tak pahuncho

### Example 1: teen packets aur 9 ka target

Packets 4, 3 aur 5 lo, `t = 9`. Shuru me sirf total 0 ban sakta hai. 4 ke baad totals 0 aur 4 hain. 3 ke baad 0, 3, 4 aur 7. 5 ke baad 5, 8 aur 9 bhi mil jate hain. Total 9 mojood hai, 4 aur 5 se.

**Kyun ye example?** Table bina andaaza lagaye bata deti hai ki kaun sa total banta hai aur kaun sa packet pehle lein.

### Brute force

Har packet ke liye lena aur chhodna dono try karo. 100 packets par ye 2^100 choices hain, jo koi computer poora nahi kar sakta.

### Optimal

Bahut si choices ek hi total deti hain, isliye choices nahi, totals yaad rakho. Shuru me `can[0]` true hai. `x` gram ke packet ke liye har total `s` possible ho jata hai agar `s - x` is packet se pehle possible tha. `s` ko `t` se `x` tak neeche chalao, taaki `can[s - x]` me purani value hi rahe. Jawab `can[t]` hai. Ye zyada se zyada 100 × 10^4 = 10^6 steps hain.

## Code likho

Input padho, `canSow` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:seed-packets-exact-sowing-weig-run]]

Time complexity O(n · t) hai aur extra space O(t) hai.

Aam galti: totals ko chhote se bade chalana. Tab ek packet kai baar lag jata hai.

**Kaun se totals possible hain ye yaad rakho, aur unhe bade se chhote update karo.**
