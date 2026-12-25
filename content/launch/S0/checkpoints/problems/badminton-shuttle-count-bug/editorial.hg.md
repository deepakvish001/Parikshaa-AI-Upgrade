## Samasya

**Badminton club ki shuttles galat ginne wale program ko theek karo.**

```text
Input    Output
3 12 5   Shuttles: 41
```

3 tubes hain aur har ek me 12 shuttles, yaani 36. 5 khuli shuttles milakar total 41 hai.

## Samasya samjho

- Pehla number bhare tubes ki ginti hai.
- Doosra ek tube me shuttles ki ginti hai.
- Teesra bahar padi khuli shuttles ki ginti hai.

> **Note:** Program bina kisi error message ke chalta hai, to jawab ko apne jawab se milana padega.

## Hal tak pahuncho

### Example 1: ek chhota kit bag

Maan lo input `2 5 1` hai. Paanch wale do tubes 10 banate hain, aur ek khuli shuttle 11. Buggy program 2, 5 aur 1 jodkar 8 print karta hai. Dono jawab alag hain, to jod me bug hai.

**Kyun ye example?** Numbers itne chhote hain ki ungliyon par gin sakte ho, isliye galat jawab turant dikhta hai.

### Brute force

Khuli shuttles se shuru karo aur har tube ke liye tube ka size ek baar jodo. Zyada se zyada 40 tubes hain to ye tez hai, aur formula check karne ka achha tarika hai.

### Optimal

Barabar groups matlab multiplication. Tubes me milakar `tubes * each` shuttles hain. Phir khuli jodo: `tubes * each + loose`. Starter me sirf pehla plus galat hai, to wahi ek sign badlo aur printing waisi hi rakho. Multiplication addition se pehle hota hai, to brackets nahi chahiye.

## Code likho

Input pehle se padha hua hai. Baaki program comment ki jagah likho.

[[code-tabs]]

## Jaancho aur seekho

[[visual:badminton-shuttle-count-bug-run]]

Time complexity O(1) hai aur extra space O(1) hai.

Aam galti: dono plus ko multiplication bana dena. Khuli shuttles koi group nahi, wo sirf judti hain.

**Chalne wala program bhi galat ho sakta hai: haath se check karo.**
