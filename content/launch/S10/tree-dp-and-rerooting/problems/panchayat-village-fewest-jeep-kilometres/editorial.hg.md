## Samasya

**Wo gaon chuno jahan sab jeeps ki chali hui total lambai sabse kam ho.**

```text
Input     Output
4 3       4 9
1 1 1 5
1 2 4
2 3 4
3 4 1
```

Gaon 4 se dekho to kisi sadak par 3 se zyada log nahi, har sadak par ek jeep, kharcha 4 + 4 + 1 = 9. Koi aur gaon isse sasta nahi.

## Samasya samjho

- Ek sadak tree ko do hisson me baant-ti hai. Jis hisse me meeting nahi hai, wahi log use paar karte hain.
- Us sadak par jeeps = us hisse ke log divide `k`, upar round karke.
- Jis hisse me koi log nahi, uska kharcha zero.

> **Note:** Jeeps har sadak par alag gini jaati hain, to alag gaon ke log saath baith sakte hain.

## Hal tak pahuncho

### Example 1: ek chhoti line jiske ek sire par bada group hai

Teen gaon ek line me lo jinme 6, 0 aur 1 log hain, sadkein 2 km ki aur `k = 3`. Gaon 1 par sirf gaon 3 wala aata hai: har sadak par ek jeep, kharcha 4. Gaon 2 par chhe log pehli sadak 2 jeeps me aur ek aadmi doosri sadak paar karta hai: kharcha 6. Gaon 3 par dono sadkon par 6 log hain: kharcha 8. Gaon 1 jeeta.

**Kyun ye example?** Isse dikhta hai ki logon ki ginti sirf jeeps ki ginti ke through asar karti hai.

### Brute force

Har gaon ko baari baari fix karo aur poora tree ghoom kar dekho ki kaun kis sadak se jaata hai. Ye `n` baar `n` steps hai, 40000 gaon par ek billion se zyada.

### Optimal

Tree ko gaon 1 par root karo aur `below[x]` nikaalo, yaani `x` ke subtree ke log. Gaon 1 ka kharcha `len · ceil(below[x] / k)` ka sum hai. Ab meeting ko parent se uske child `x` par le jao. Baaki har sadak ke dono hisse waise hi rehte hain. Sirf beech wali sadak badalti hai: pehle use `below[x]` log paar karte the, ab `total − below[x]`. To har gaon ka kharcha uske parent se constant time me milta hai.

## Code likho

Input padho, `meetingVillage` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:panchayat-village-fewest-jeep-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: sabse beech wala gaon chun kar ruk jaana. Uska kharcha sach me sabse kam hota hai, par poori jeeps ki wajah se doosre gaon bhi barabar ho sakte hain, aur unme se kisi ka number chhota ho sakta hai.

**Jab root hilane se sirf ek sadak badle, to rerooting ek line ka hisaab hai.**
