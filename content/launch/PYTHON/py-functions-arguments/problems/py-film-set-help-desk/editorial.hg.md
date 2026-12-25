## Samasya

**Kaunse chaar functions apne baare mein itna batate hain ki help desk unhe call kar sake?**

```text
Input                    Output
2                        22
call meal_packets 12 8   slate(scene: str, take: int) -> str
help slate               Text for the clapper board.
```

`12` crew aur `8` extras `20` log hue, to `2` spare aur `22` packets. `slate` ki help uski annotations se banti hai aur phir docstring dikhati hai.

## Samasya samjho

- Signature wali line `__annotations__` se banti hai, isliye koi note chhoota to output badal jaata hai.
- Driver har word ko annotated type se convert karke tumhe call karta hai.

> **Note:** Python khud annotation se kabhi convert nahi karta; ye driver aisa karta hai.

## Hal tak pahuncho

### Example 1: zero wala scene code

`call slate 05 2` lo. Driver `slate` ke notes padhta hai: `scene` ke liye `str` aur `take` ke liye `int`. Wo `str("05")` aur `int("2")` chalata hai, phir `slate("05", 2)`, jo `scene 05 take 2` return karta hai. Agar `scene` par `int` likha hota to zero kho jaata.

**Kyun ye example?** annotation tay karti hai ki function ko kaunsi value milegi.

### Brute force

Har help text aur type ki doosri table haath se rakho aur `if` se chuno. Chal jaata hai, par function badalne par table aur code alag ho jaate hain.

### Optimal

Jaankari function par hi rakho. Body ke pehle statement mein likhi string `__doc__` mein store hoti hai. Har `name: type` aur `-> type` `__annotations__` dictionary mein usi order mein store hote hain. Phir ek driver kisi bhi function ko sambhal sakta hai.

## Code likho

Input padho, `shoot_minutes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: help ko `#` comment mein likhna. Comment compile hote hi gayab ho jaata hai, aur `__doc__` `None` reh jaata hai.

**Docstring aur annotations function ke saath chalte hain, aur program unhe padh sakta hai.**
