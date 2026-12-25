## Samasya

**Har member ke liye wo locker batao jisme chhupane ke har sahi tareeke me uska packet hota hai, ya batao ki koi tareeka nahi.**

```text
Input   Output
7 7     0 0 3 4 5 6 7
1 2
2 1
3 1
4 3
5 4
6 6
6 7
```

Locker 5 par khatam hone wali chain aakhir se bharti hai. Member 1 aur 2 lockers 1 aur 2 baant kar adla badli kar sakte hain, isliye dono 0 hain.

## Samasya samjho

- Har member apne do me se ek locker chunta hai, aur koi locker do baar nahi chuna jaata.
- Locker tabhi pakka hai jab har sahi tareeka use hi use kare.
- Ek bhi namumkin group ho to poora jawab `-1` hai.

> **Note:** Same do lockers wale do members dono anishchit hain, chahe dono lockers pakka bharte hon.

## Hal tak pahuncho

### Example 1: ek path, ek extra member ke bina aur ke saath

Lockers 1 se 3 lo aur members `(1,2)` aur `(2,3)`. Member 1 locker 1 le aur member 2 locker 2 ya 3, ya member 1 locker 2 le aur member 2 locker 3. Kuch bhi pakka nahi. Ab teesra member `(3,3)` jodo. Locker 3 uska hai, to member 2 ko 2 aur member 1 ko 1 lena padta hai.

**Kyun ye example?** Ek extra member poore free path ko poori tarah forced bana deta hai.

### Brute force

Har member ke liye dono lockers try karo. Ye 2^50000 tak tareeke hain.

### Optimal

Lockers ko points aur members ko lines banao. Kisi connected group me lines points se zyada hon to namumkin hai. Lines points se kam hon to group ek tree hai jisme ek khaali locker hai, aur khaali jagah kisi bhi point par ja sakti hai, to koi member forced nahi. Ginti barabar ho to har locker bharta hai. Jis locker ka ek hi member hai use wahi milega; dono hatao aur dohrao. Jo bachta hai wo ring hai jo do dishaon me bhar sakti hai, sivaay us member ke jiske dono lockers ek hi hain.

## Code likho

Input padho, `certainLockers` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:whose-hiding-place-is-certain-run]]

Time complexity O(n + s) hai aur extra space O(n + s) hai.

Aam galti: Khaali locker wale group me bhi ek-member wale lockers hata dena.

**Kuch bhi force karne se pehle har group ke points aur lines gino.**
