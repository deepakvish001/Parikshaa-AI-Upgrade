## Samasya

**Chambers ko us kram me likho jisme cheenti unme pehli baar jaati hai.**

```text
Input   Output
6 6     1 2 4 5 3 6
1 2
1 3
2 4
2 5
3 5
5 6
```

Cheenti 3 se pehle 2 leti hai, phir 4. 4 dead end hai, to 2 par laut kar 5 leti hai, 5 se 3 jaati hai, aur aakhir me 6.

## Samasya samjho

- Agla chamber cheenti ke chamber ka sabse chhota unvisited padosi hai.
- Wapas chalne se diary me kuch nahi judta.
- Sirf wahi chambers aate hain jahan 1 se pahunch sakte ho.

> **Note:** Chamber 3, chamber 1 ka padosi hai, par cheenti usme baad me chamber 5 se jaati hai.

## Hal tak pahuncho

### Example 1: chambers ka ek square

Tunnels 1-2, 2-3, 3-4 aur 1-4 lo. Cheenti 2, phir 3, phir 4 jaati hai. 4 ka padosi 1 pehle se visited hai, to wo poora wapas aati hai. Diary 1 2 3 4.

**Kyun ye example?** Chamber 4, chamber 1 ko chhoota hai, phir bhi aakhir me aata hai. Yahi depth pehle hai.

### Brute force

Har chaal par saare tunnels padhkar sabse chhota unvisited padosi dhoondho. 60000 chambers aur tunnels par bahut slow.

### Optimal

Har padosi list sort karo. Stack me chamber 1 se raasta rahta hai. Top chamber ka agla unread padosi lo. Unvisited ho to mark karo, likho aur push karo. List khatam ho to pop. Recursion bhi yahi kram deta hai, par lambi chain me stack overflow ho sakta hai.

## Code likho

Input padho, `visitOrder` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ant-explorer-first-visit-order-run]]

Time complexity O((n + m) log n) hai aur extra space O(n + m) hai.

Aam galti: stack me push karte hi saare padosiyon ko visited mark kar dena. Tab kram badal jaata hai.

**Node ko tab mark karo jab sach me usme jao, aur poora raasta stack me rakho.**
