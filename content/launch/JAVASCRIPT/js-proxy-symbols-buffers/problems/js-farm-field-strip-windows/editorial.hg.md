## Samasya

**Aisi strips kaise banayein jo ek khet share karein, negative index lein aur bahar ke writes mana karein?**

```text
Input          Output
4 6            2
SUB 1 1 3      OK
WATER 2 100    255
SET 2 -1 300   0 100 255 0
LAND           OUT
SET 2 2 9      255
GET 1 -2
```

Strip khet ke bytes mein hi likhti hai, isliye `LAND` uska paani dikhata hai. Do plot wali strip ka index `2` bahar hai, to write throw karta hai.

## Samasya samjho

- Strip aur uske hisse khidkiyan hain; sirf `copy` ki nayi zameen hoti hai.
- Rukna aur round karna clamped view karta hai.

> **Note:** typed array apne bahar ke write ko chupchaap ignore karta hai, isliye proxy ko mana karna padta hai.

## Hal tak pahuncho

### Example 1: khidki ke andar khidki

Paanch plots lo. `sub(1, -1)` plot `1` se `3` leta hai. Uska `sub(1, 3)` plot `2` aur `3` leta hai. Use `10` paani dene se do bytes badalte hain, aur teenon strips ye dikhati hain. Pehle bani `copy` ab bhi zeros dikhati hai.

**Kyun ye example?** har khidki wahi bytes dikhati hai, to kuch idhar udhar bhejna nahi padta.

### Brute force

Har strip ke liye khet ki positions ki list rakho aur har read write khet se karo. Chalta hai, par khidki ka hisaab khud likhna padta hai, aur copy ko alag tarah ki strip chahiye.

### Optimal

Strip ek `Uint8ClampedArray` view hai jo proxy mein lipta hai. `get`, `set` aur `has` number jaisi key ko position banate hain, negative mein length jod kar. `sub` `subarray` ko lapetta hai aur `copy` `slice` ko. Typed array ke methods, jaise uska iterator, asli view se bind hote hain.

## Code likho

Input padho, `openStrip` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * n) hai aur extra space O(q * n) hai.

Aam galti: `sub` ke liye `slice` lagana: values pehle sahi lagti hain aur khet kabhi nahi badalta.

**Jaano kaunsi call khidki deti hai aur kaunsi copy.**
