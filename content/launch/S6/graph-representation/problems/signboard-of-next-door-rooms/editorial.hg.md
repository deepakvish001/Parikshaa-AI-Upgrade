## Samasya

**Har room ke liye batao ki uske paas kitne padosi rooms hain aur kaun se, badhte kram me.**

```text
Input   Output
4 4     2 2 3
3 4     2 1 3
3 2     3 1 2 4
2 1     1 3
1 3
```

Room 1, 2 aur 3 se juda hai. Room 2, 3 aur 1 se juda hai. Room 3, 4, 2 aur 1 se juda hai. Room 4 sirf 3 se juda hai.

## Samasya samjho

- Corridor dono taraf chalta hai, to `u v` se `u` ke board par `v` aur `v` ke board par `u` aata hai.
- Corridors kisi bhi kram me aate hain, par har board sorted hota hai.
- Bina corridor wale room ki bhi line hoti hai.

> **Note:** In sab lists ko milakar graph ki adjacency list kehte hain.

## Hal tak pahuncho

### Example 1: ek kaanta jisme numbers ulte-seedhe kram me aate hain

4 rooms aur corridors 2-4, 2-1 aur 2-3 lo. Room 2 ki list me pehle 4, phir 1, phir 3 aata hai. Rooms 4, 1 aur 3 me 2 aata hai. Sort ke baad room 2 ke paas 1 3 4 hai.

**Kyun ye example?** Room 2 ki entries bina kram ke aati hain, to dikhta hai ki lists sort kyun karni hain.

### Brute force

Har room ke liye saare corridors dekho aur doosre sire jama karo. 20000 rooms aur 50000 corridors par ye karib 10^9 checks hain.

### Optimal

`n` khaali lists banao. Har corridor ek baar padho aur dono lists me daalo. Saari lists me milakar `2 * m` numbers hote hain. Har list sort karo, phir uski ginti aur numbers print karo. `n * n` wali table ko yahan 400 million cells chahiye hote, isliye lists sahi choice hain.

## Code likho

Input padho, `signboards` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:signboard-of-next-door-rooms-run]]

Time complexity O(n + m log m) hai aur extra space O(n + m) hai.

Aam galti: corridor sirf ek list me daalna, ya sort karna bhoolna.

**Lists sirf wahi corridors rakhti hain jo hain, isliye kam corridors par memory kam lagti hai.**
