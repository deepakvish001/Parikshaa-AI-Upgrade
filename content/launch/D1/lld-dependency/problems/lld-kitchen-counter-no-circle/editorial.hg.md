## Samasya

**Kitchen aur counter ko saath kaam karne do, jabki sirf ek doosre ko jaanta ho.**

```text
Input        Output
9            1
order t1 3   2
order t1 2   3
order t2 4   1 3
cooking      3 2
pass 3       1
cooking      1 3 2
waiting t1
pass 2
served
```

Dish 1 aur 3 saath pakti hain. Dish 1 3 minutes baad ready hai aur counter dish 2 deta hai. Ek minute baad dish 3 ready hai, aur 5 minutes par dish 2.

## Samasya samjho

- Counter ko kitchen ka `cook` chahiye. Kitchen ko bas koi chahiye jo `ready` sune.
- Interface kitchen ki taraf ka hai: wo kehta hai kitchen kya batana chahti hai, ye nahi ki counter kya hai.
- Calls ab bhi dono taraf jaati hain, par jaankari ek hi taraf jaati hai.

> **Note:** `ready` se `passTime` khatam hone se pehle hi wapas `cook` call ho sakta hai. Isliye kisi ko batane se pehle kitchen ki lists theek honi chahiye.

## Hal tak pahuncho

### Example 1: ek stove wali chai ki dukaan

Table `x` 1 minute ki chai aur 2 minutes ka toast order karti hai. Chai kitchen mein jaati hai, toast counter par wait karta hai. 3 minutes beetne do. Pehle ke baad counter sunta hai ki chai ready hai aur toast deta hai, jo doosre aur teesre minute mein pakta hai. Dono serve ho gaye.

**Kyun ye example?** Sab kuch ek hi `passTime` ke andar hota hai, isliye khabar sahi minute mein aani chahiye.

### Brute force

Kitchen ko `Counter` type ki field do. Chalta hai, par bina counter ke kitchen ban nahi sakti, aur display board ke liye doosri kitchen class chahiye hogi.

### Optimal

Kitchen ek-ek minute chalti hai: pakao, poori dishes utaro, batao, waiting shuru karo. Counter har table ki line rakhta hai, aur uski sirf pehli dish kitchen mein hoti hai. `ready` par wo us dish ko hatata hai aur agli deta hai. Program dono ko banata aur jodta hai.

```text
   Counter -----------------------------> Kitchen
   lines of the tables, served            stoves, cooking, queue
   order, served, waiting                 setListener, cook,
      |                                   passTime, cooking
      |                                      |
      |  implements        «interface»       |  tells
      +----------------->  ReadyListener <---+
                           ready(number)
                                ^
                                |
                           Board (the program's)
```

## Code likho

Ek `Kitchen` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(s) for a minute hai aur extra space O(d) hai.

Aam galti: Stoves par chalte chalte hi listener ko bata dena. Uska `cook` phir usi list ko badal deta hai jis par tum chal rahe ho.

**Circle wahan todo jahan ek taraf ko sirf kuch batana hai.**
