## Samasya

**Har corner par logon ki ginti nikaalo jab bheed ek minute se agle minute mein badalna band kar de.**

```text
Input         Output
1             200.000000000 100.000000000
2 1 0.5 300
1 0
0 1 1
```

200 aur 100 waise hi rehte hain: 200 ke aadhe corner 1 tak chalte hain, aur baaki 100 log dead end ke 100 ke saath bus se laut aate hain.

## Samasya samjho

- Sadak ke start par width mein uska share hi maayne rakhta hai.
- Jis corner tak na bus aati hai na sadak, uski bheed 0 hai.
- Bus mein wahi sab log hain jo paidal nahi pahunche.

> **Note:** Tiki hui bheed ek minute ki table ka eigenvector hai, eigenvalue 1 ke saath. Koi aur eigenvalue size mein `stay` se bada nahi hai.

## Hal tak pahuncho

### Example 1: do corners, dono taraf sadak

Dono sadkon ki width 1, bus corner 0 par rukti hai, `stay` 0.5 hai aur 90 log hain. Shuru (90, 0). Phir (45, 45), phir (67.5, 22.5), phir (56.25, 33.75). Ye (60, 30) par tikta hai.

**Kyun ye example?** Values jawab ke aas paas jhoolti hain, aur har jhoola pichhle ka aadha hota hai.

### Brute force

Har corner ki ek linear equation likho aur solve karo. 10,000 corners par sirf table hi 800 MB leti hai aur solve karna bahut lamba hai.

### Optimal

Sirf sadkein rakho. Har minute ek sadak apne start ki bheed ka `stay` guna apna share le jaati hai; end corner ke hisaab se weighted count ise jodta hai. `walkers` mein se jo kam pade wo bus se aaye. Tab tak dohraao jab tak badlaav bahut chhota na ho.

## Code likho

Input padho, `crowd_at_corners` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(r (n + m)) for r minutes hai aur extra space O(n + m) hai.

Aam galti: Dead ends ko bhool jaana. Unke log har minute thode thode gayab hote hain aur sum `walkers` se kam ho jaata hai.

**Bheed ko sadkon par chalao, jo kam pade unhe bus mein bithao, aur dohraao.**
