## Samasya

**Aisa object kaise banao jiski key run time par tay ho aur plates hamesha paise se match karein?**

```text
Input        Output
lunch 40 3   100 2 0
top 100      100 2 1
top -20      39 0 1
put 39
```

100 rupaye se 40 wali 2 plates aati hain. Negative topup refuse ho kar gina jaata hai. Paisa seedha 39 set karte hi 0 plates aani chahiye.

## Samasya samjho

- Key `name` ke andar ka text hai, shabd `name` nahi.
- Paisa `topup` ke bina bhi badal sakta hai.

> **Note:** getter property ki tarah bina brackets padha jaata hai, aur setter assignment par chalta hai.

## Hal tak pahuncho

### Example 1: chai ka card

`makeCard("tea", 6)` call karo. Object mein `tea` key 0 ke saath hai. `card.topup = 15` setter chalata hai aur `tea` 15 ho jaata hai; `plates` ab 2 hai. Phir `card.tea = 5` bina kisi setter ke paisa badalta hai, aur `plates` padhne par 0 nikalta hai.

**Kyun ye example?** doosra badlav `topup` ko chhod deta hai, wahin stored count purana pad jaata.

### Brute force

Ek `plates` number rakho aur jahan paisa badle wahan update karo. Ye sirf unhi badlavon par chalta hai jo tumhe dikhte hain, aur paise par seedha write unme nahi.

### Optimal

`[name]: 0` likho taaki key variable se aaye. `get plates()` mein `this[name]` ko `price` se divide karke floor karo. `set topup(x)` sirf positive amount jode aur baaki gine.

## Code likho

Input padho, `makeCard` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) per step hai aur extra space O(1) hai.

Aam galti: `name: 0` likhna, jo `name` naam ki key banata hai, ya plates compute karne ki jagah store karna.

**Jo doosri values par depend kare use compute karo, aur writes ko setter se bachao.**
