## Samasya

**Camp 1 se camp n tak ka best pakka time nikaalo jab ek trail kisi bhi pal dab sakti hai.**

```text
Input   Output
5 7     8
1 2 2
2 5 3
1 3 4
3 5 4
2 3 2
3 4 2
4 5 3
```

Agar shuru me trail 1-2 dabi hai, to camp 3 se 4 + 4 = 8 lagte hain. Agar camp 2 par khade hone par 2-5 gayab hai, to 2 + 2 + 4 = 8 lagte hain.

## Samasya samjho

- Dabi hui trail use sirf uske do camps me se ek par dikhti hai.
- Toofan ke waar ke baad baaki safar us trail ke bina ek normal shortest path hai.
- Agar dabi hui trail use poori tarah rok sakti hai, to jawab `-1` hai.

> **Note:** Jis trail par wo nahi chalega use dabane se toofan ko kuch nahi milta, isliye sirf uski agli best trail maayne rakhti hai.

## Hal tak pahuncho

### Example 1: unhi do camps ke beech do trails

Do camps 7 aur 9 ki trails se jude hain. Agar kuch nahi dabta to use 7 chahiye. Agar toofan pehli le leta hai to 9 chahiye. Isliye safe time 9 hai.

**Kyun ye example?** Unhi camps ke beech ki doosri trail ek poora detour hai.

### Brute force

Har dabi trail ke liye alag search karo. 30000 camps ke liye ye 30000 searches hain.

### Optimal

`D(v)` toofan se pehle `v` se safe time ho. `v` par toofan best trail le sakta hai, aur tab use `R(v)` chahiye, yaani uske bina shortest raasta. Ya wo ek trail se `u` tak chalta hai aur use `w + D(u)` chahiye. Isliye `D(v) = max(R(v), min(w + D(u)))`, aur camp n se doosri Dijkstra ise nikaalti hai. `R(v)` ke liye n tak ke shortest paths ka tree banao. Detour `v` ke subtree ke andar neeche jaata hai, tree ke bahar ki ek trail `(x, y)` se nikalta hai, aur phir seedha n tak jaata hai. Uska time `dist[x] + w + dist[y] - dist[v]` hai. Isliye in trails ko `dist[x] + w + dist[y]` se sort karo. Har trail apne tree path ke un saare camps ka detour tay karti hai jinka abhi nahi hua, aur union-find tay ho chuke camps ke upar se kood jaata hai.

## Code likho

Input padho, `safeTime` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:one-trail-may-vanish-tonight-run]]

Time complexity O(m log n) hai aur extra space O(n + m) hai.

Aam galti: shortest path par hi rehna. Achhe detours wala lamba raasta zyada safe ho sakta hai.

**Pehle nikaalo ki har camp par trail tootne se kitna lagta hai, phir best worst case dhoondho.**
