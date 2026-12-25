## Samasya

**Cook do ya teen saanjhe bartan kaise le ki rasoi kabhi jam na ho?**

```text
Input        Output
4 2 1        together yes
2 0 1 10 0   cook 1 done 1 burnt 0
2 2 3 5 1    cook 2 done 0 burnt 1
             use 10 10 5 5
             faults 0
             left 0
```

Parchiyan `0 1` aur `2 3` mein kuch common nahi, to dono cooks ek saath apni dish mein ho sakte hain. Doosri dish jalti hai, phir bhi `left 0` batata hai ki bartan wapas aa gaye.

## Samasya samjho

- Parchi ke order par bharosa mat karo: wo `3 4 1` bhi ho sakta hai.
- Baat poori rasoi ki hai: wait ka gol chakkar nahi banna chahiye, par bina common bartan wale cooks saath kaam karte rahen.

> **Note:** exception aage jaani chahiye, isliye `finally` lagao aur use pakdo mat.

## Hal tak pahuncho

### Example 1: teen cooks ek gol mein

Parchiyan `0 1`, `1 2` aur `2 0` hain. Parchi ke order mein har cook ko pehla bartan milta hai: 0, 1 aur 2. Phir har ek agle ka wait karta hai aur koi kuch wapas nahi karta. Sort karne par teesra cook `0 2` leta hai: bartan 0 busy hai, to wo khaali haath wait karta hai. Bartan 2 doosre cook ke liye free rehta hai, jo khatam kar leta hai.

**Kyun ye example?** order mein ek badlaav gol chakkar tod deta hai.

### Brute force

Poore method par ek lock kabhi deadlock nahi karta. Par tab alag bartan wale do cooks bhi ek doosre ka wait karte hain, aur program `together no` print karta hai.

### Optimal

Bartanon ko number do aur hamesha chhote se bade ki taraf lo. Maano cooks gol mein wait kar rahe hain. Har ek ke paas ek bartan hai aur wo usse bade ka wait kar raha hai, to gol ghoomte hue number badhte hi jaate hain aur shuruaat se bhi bade ho jaate hain. Ye namumkin hai, isliye gol ban hi nahi sakta. `need` ki copy sort karo, gino kitne liye, aur `finally` mein utne hi wapas karo.

## Code likho

Input padho, `shoot` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(r * k * c log c) hai aur extra space O(c) hai.

Aam galti: sirf classic case theek karna, jaise pehle do bartanon ko hi order karna ya aakhri cook ka order ulta karna.

**Locks ka ek global order matlab wait ka gol nahi, aur deadlock nahi.**
