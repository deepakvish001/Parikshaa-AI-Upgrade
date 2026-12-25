## Samasya

**Alag side aur alag fill wale teen fixed-width boxes kaise banate hain?**

```text
Input        Output
1            |**12***|poha........|    25|
12 poha 25
```

Room `12` beech mein hai, pehle 2 stars aur baad mein 3, `poha` ke baad 8 dots hain, aur `25` se pehle 4 spaces.

## Samasya samjho

- Width box ka sabse chhota size hai, sabse bada nahi.
- `|` string ka normal text hai, isliye unse spaces bhi dikh jaate hain.

> **Note:** default mein text left jaata hai aur numbers right, isliye arrow khud likhna safe hai.

## Hal tak pahuncho

### Example 1: idli ka ek order

Room `305`, dish `idli` aur rate `30` lo. Room 7 mein se 3 jagah leta hai, to 4 stars chahiye, dono taraf 2: `**305**`. Dish 12 mein se 4 jagah leti hai, to uske baad 8 dots aate hain. Rate 6 mein se 2 jagah leta hai, to pehle 4 spaces. Chaar `|` ke saath jodne par parchi ban jaati hai.

**Kyun ye example?** har box ek alag side dikhata hai, aur numbers ginne mein aasaan hain.

### Brute force

Loop mein ek ek fill character jodo jab tak box poora na ho. Chalta hai, par beech wale box ka rule khud banana padta hai aur har side ka alag code likhna padta hai.

### Optimal

Python braces ke andar hi padding kar deta hai. Colon ke baad fill character, phir arrow, phir width aati hai, to `{room:*^7}` beech mein rakhta hai, `{dish:.<12}` left aur `{rate:>6}` right. Value width se lambi ho to Python use poora likhta hai.

## Code likho

Input padho, `token_slip` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: room ke liye `str.center` lagana. Wo extra star left mein daal sakta hai, jo yahan ka rule nahi hai.

**Braces ke andar isi order mein socho: fill, side, width.**
