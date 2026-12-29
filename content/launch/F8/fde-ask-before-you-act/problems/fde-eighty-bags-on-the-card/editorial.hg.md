## Samasya

**Call tabhi chalao jab wo theek wahi call ho jo card par thi, aur ek hi baar.**

```text
Input
1
{"cards": {"Y1": {"tool": "place_order", "args": {"mill": "Kisan Sugar", "item": "sugar", "bags": 80}}, "Y2": {"tool": "place_order", "args": {"mill": "Kisan Sugar", "item": "sugar", "bags": 80}}}, "calls": [{"yes": "Y1", "tool": "place_order", "args": {"bags": 80, "item": "sugar", "mill": "Kisan Sugar"}}, {"yes": "Y1", "tool": "place_order", "args": {"mill": "Kisan Sugar", "item": "sugar", "bags": 80}}, {"yes": "Y2", "tool": "place_order", "args": {"mill": "Kisan Sugar", "item": "sugar", "bags": 800}}, {"yes": null, "tool": "place_order", "args": {"mill": "Kisan Sugar", "item": "sugar", "bags": 80}}]}

Output
[{"run": true}, {"run": false, "why": "used"}, {"fields": ["bags"], "run": false, "why": "changed"}, {"run": false, "why": "no yes"}]
```

Pehli call card Y1 se milti hai aur use kharch kar deti hai. Uske baad Y1 kisi kaam ka nahi, Y2 par 800 bags badlaav hai, aur aakhri call ke paas yes nahi hai.

## Samasya samjho

- Jo argument sirf ek taraf hai wo badlaav hai, chahe wo `null` ho.
- Badli hui call yes ko kharch nahi karti.
- Dict ke andar naamon ke kram ka koi matlab nahi.

> **Note:** Asli systems aksar pakke text ki jagah uska hash rakhte hain. Rule wahi hai.

## Hal tak pahuncho

### Example 1: sign kiya hua cheque: us par likhi rakam bhi sign ka hissa hai

Card par 2 bags aur credit `false` hai. Call jisme `on_credit` nahi hai: changed. Call jisme 2 bags aur `false` hai: chalti hai. Wahi call ek baar aur: used.

**Kyun ye example?** Ek hi yes ke liye teen alag jawab dikh jaate hain.

### Brute force

Dono values mein saath saath chalo aur har kadam par content se pehle type milao. Ye sahi hai, par ek sawaal ke liye bahut code hai.

### Optimal

Har value ko `json.dumps(value, sort_keys=True)` se likho aur text milao. Naam dono taraf se lo. Yes ko used mein sirf us jagah daalo jahan call chalti hai.

## Code likho

Input padho, `gate` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n * a) per case hai aur extra space O(n) hai.

Aam galti: Parsed values par `==` lagana. Python mein `1 == True` hai, isliye ek flag number ki jagah le sakta hai.

**Yes us cheez ka hai jo insaan ne dekhi, us ka nahi jo agent baad mein bhejta hai.**
