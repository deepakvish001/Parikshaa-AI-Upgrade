## Samasya

**Kaunsa generator washing days ek ek karke deta hai aur `open` aur `close` sahi waqt par likhta hai?**

```text
Input     Output
1 2 3 7   made
6         open 0
make 0    1
next 0    5
next 0    7
next 0    close 0
next 0    done
next 0    done
```

Generator banta hai aur kuch note nahi hota. Pehla `next` `open` note karta hai aur din 1 deta hai. Din 3 chhoot jaata hai. Din 7 ke baad wali call `close` note karti hai aur `done` batati hai.

## Samasya samjho

- Output mein note ki jagah batati hai ki code kab chala.
- Band din chhoot jaata hai, aur list uske aage chalti hai.

> **Note:** `rest` `close` note tabhi likhta hai jab `k` din milne se pehle din sach mein khatam ho jaayein.

## Hal tak pahuncho

### Example 1: chhota hafta

`first` 3, `gap` 1, `off` 4, `last` 5 lo. Generator banane par sirf `made` print hota hai. Pehla `next` `open` note karke `yield 3` tak chalta hai. Doosra aage chalta hai, din 4 chhodta hai aur 5 yield karta hai. Teesra loop se bahar aata hai, `close` note karta hai aur `done` kehta hai.

**Kyun ye example?** isme ek chhoota din bhi hai aur dono notes bhi.

### Brute force

Har achha din array mein daalo, `close` note karo, phir array ko `yield*` karo. Din sahi aate hain, par kisi ke din dekhne se pehle register band ho jaata hai, aur ek din chahiye tab bhi saare nikalte hain.

### Optimal

Body ko kahani jaisa likho: `open` note karo, `first` se `gap` ke step mein dinon par loop chalao, `day % off` zero na ho to `yield` karo, aur loop ke baad `close` note karo. JavaScript har `yield` par body ko rok deta hai aur agle `next()` par jagata hai, isliye loop variable khud jagah yaad rakhta hai.

## Code likho

Input padho, `washDays` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(off) work per day given in the usual case hai aur extra space O(1) hai.

Aam galti: ye sochna ki `washDays(...)` call karte hi pehli lines chal jaati hain. Call sirf ruka hua generator banati hai.

**Generator utna hi chalta hai jitna agli value dene ke liye chahiye.**
