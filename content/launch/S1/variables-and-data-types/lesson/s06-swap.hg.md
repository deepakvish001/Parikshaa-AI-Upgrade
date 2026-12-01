**Swap** matlab: do variables ki values aapas me badalna. Agar `left` 5 hai aur `right` 8, to swap ke baad `left` 8 aur `right` 5.

Zyaadatar log pehle jo idea try karte hain wo galat hai:

```text
left ← right      (left is 8)
right ← left      (right is 8 too: the 5 is lost)
```

Jis pal `left` ko 8 milta hai, uski purani value 5 chali jaati hai, isliye `right` sirf 8 copy kar sakta hai. Hal ek teesra dabba hai, `temp`, jo kuch mitne se pehle copy rakh leta hai:

```text
temp ← left
left ← right
right ← temp
```

Do glass socho, ek me doodh aur ek me juice. Inhe badalne ke liye ek teesra khaali glass chahiye. Neeche ka dry run in 3 kadmon ko asli values ke saath follow karta hai.
