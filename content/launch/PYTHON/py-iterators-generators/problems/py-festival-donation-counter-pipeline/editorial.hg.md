## Samasya

**Stages ki aisi chain kaise banao jisme value ek sire se dali jaaye aur khud aage badhti jaaye?**

```text
Input    Output
2 1 8    -
cut 2    -
pack 2   10
min 10   -
1 5      10
2 7      -
2 10     12 end:12:2
1 2      end:10:1
1 9
1 4
1 end
2 end
```

Counter 1 par 5 aur 9 kat kar 3 aur 7 bante hain, jo pack hokar 10 hote hain. 4 kat kar 2 banta hai aur rukta hai, jab tak counter band hone par aage na jaaye.

## Samasya samjho

- `pack` sum tabhi bhejta hai jab group bhar jaaye ya counter band ho.
- Aage wale stages wahi sum dekhte hain, alag alag rakamein nahi.

> **Note:** dono counters ke coroutines alag hain, isliye unme kuch saanjha nahi.

## Hal tak pahuncho

### Example 1: do packs ke saath band karna

`pack 2` phir `pack 3` lo aur 1, 2, 3 bhejo. Pehla pack 3 bhejta hai aur 3 rakh leta hai. Doosra mila hua 3 rakhta hai. `end` par pehla apna 3 bhejta hai, phir `None`. Doosre ke paas ab 3 aur 3 hain, wo 6 bhejta hai, phir `None` box ko deta hai, jo `6 end:6:1` dikhata hai.

**Kyun ye example?** isse dikhta hai ki stage ko `None` aage dene se pehle apna bacha hua bhejna padta hai.

### Brute force

Chalti rakamon ki list rakho, har stage us list par lagao, aur har baar poori box list jodo. Sahi hai, par har daan par box dobara jodna quadratic hai.

### Optimal

Generator pehle `next` tak kuch nahi karta, isliye decorator `next` call karke taiyaar coroutine lautata hai. Har stage `while True` mein `x = yield` hai, kuch numbers rakhta hai, aur rule kahe tab `nxt.send` karta hai. Box chalta total aur ginti rakhta hai.

## Code likho

Input padho, `pack` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * stages) hai aur extra space O(stages) hai.

Aam galti: pehla `next` bhool jaana; tab number ka pehla hi `send` `TypeError` deta hai.

**Push pipeline mein har stage prime hota hai, apna state rakhta hai aur tay karta hai ki aage kya jaaye.**
