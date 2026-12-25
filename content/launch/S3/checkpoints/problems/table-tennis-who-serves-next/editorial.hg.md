## Samasya

**Har score ke liye batao ki agla point kaun serve karega.**

```text
Input     Output
4         A
2 4 0 0   B
2 4 2 1   A
2 4 4 4   B
2 4 5 4
```

k = 2 aur m = 4 ke saath scores 0 : 0, 2 : 1 aur 4 : 4 par serve 0, 1 aur 4 baar badla hai, to A, B, A. 5 : 4 par 5 badlav hain, to B.

## Samasya samjho

- `k` normal hisse me ek serving block ki lambai hai.
- `m` wo score hai jo dono ko chahiye, uske baad serve har point par badalta hai.
- Sirf badlav ki ginti matter karti hai: even matlab `A`, odd matlab `B`.

> **Note:** `2m`, `k` ka multiple hai, isliye dono hisse bina toote block ke jud jaate hain.

## Hal tak pahuncho

### Example 1: 3 ke blocks wala chhota game

k = 3 aur m = 3 lo. 3 : 2 par paanch points khele gaye, ek poora block, to B serve karti hai. 3 : 3 par do blocks ho gaye, to A. 4 : 3 par ek aur point serve ko B ke paas le jaata hai.

**Kyun ye example?** Ye normal hisse se late hisse me jaata hai, jahan ginne ka tareeka badalta hai.

### Brute force

Ek ek point khelo aur rule ke hisaab se serve badlo. Scores 2·10^9 tak jaate hain aur 10^4 scores hain, to ye bahut slow hai.

### Optimal

Maano `p = a + b`. Normal hisse me serve `p / k` baar (neeche round) badla hai. Agar dono ke kam se kam `m` hain, to pehle `m : m` tak ke `2m / k` badlav gino, phir baad ke har `p - 2m` points par ek badlav jodo. Jawab is ginti ki parity hai. `p` ko 64-bit type me rakho.

## Code likho

Input padho, `serverNext` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:table-tennis-who-serves-next-run]]

Time complexity O(1) for each score hai aur extra space O(1) hai.

Aam galti: ye check karna ki kisi ek player ke `m` points hain. Late rule ke liye dono chahiye.

**Ghoomne wali baari, ghoomne ki ginti modulo players se tay hoti hai.**
