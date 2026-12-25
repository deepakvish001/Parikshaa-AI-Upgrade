## Samasya

**Ghatte hue ek tank se orders kaise dein aur sahi order par rukein?**

```text
Input      Output
2 3 10 4   2 3 3
0 1 4      2331461
1 2 3      0 4 0
0 1 5      0 0 3
1 0 1
```

Tank mein 10 litre hain. 4 aur 3 litre ke baad sirf 3 bachte hain, isliye 5 wala order kaam khatam kar deta hai. Teen orders padhe gaye aur do daale gaye.

## Samasya samjho

- Jo order nahi samata wo padha jaata hai, par na kuch daala jaata hai na note hota hai.
- Bache paani ke barabar wala order daala jaata hai.
- Grid mein har row ki alag list chahiye.

> **Note:** rukne ke baad koi chhota order bhi nahi dena.

## Hal tak pahuncho

### Example 1: beech mein rukna

8 ka tank aur 5, 4, 2 litre ke orders lo. Pehle ke baad 3 bachte hain. Doosre ko 4 chahiye, jo zyada hai, to loop break karta hai. 2 wala order sama jaata, par wo padha nahi jaata. Result: 1 daala, 2 padhe, 3 bache.

**Kyun ye example?** filter lagate to teesra order bhi de dete.

### Brute force

Daale gaye orders ki list rakho aur jab total chahiye tab use dobara jodo. Sahi hai, par kaam orders ki ginti ke square se badhta hai, 40000 par bahut slow.

### Optimal

Is kaam mein badalti state hai (`left`), rukne ka point hai, aur ek call hai jo uske asar ke liye hoti hai. `break` wala seedha `for` loop teeno dikhata hai. Ye iterator se ek ek order leta hai, to rukne ke baad kuch nahi padha jaata. Grid wahi jagah hai jahan comprehension jamta hai: `[[0] * c for _ in range(r)]` har baar nayi row banata hai.

## Code likho

Input padho, `water_plots` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q + r * c) hai aur extra space O(r * c) hai.

Aam galti: `[[0] * c] * r` likhna; tab sab rows ek hi list hain aur ek order poore column ko paani de deta hai.

**Collection banani ho to comprehension, process chalana ho to loop.**
