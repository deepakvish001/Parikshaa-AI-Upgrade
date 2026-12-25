## Samasya

**Aisi chhoti shelf kaise rakhein jahan items dono siron par ja sakein aur front wala pehle hate?**

```text
Input    Output
2 6      soap rice
S soap
S milk
S soap
S rice
P
C milk
```

Soap aur milk bikte hain, phir soap dobara, to order milk, soap ho jaata hai. Rice naya hai aur teen items bana deta hai, isliye milk hatta hai aur print soap rice dikhata hai.

## Samasya samjho

- Pehle se maujood item ki sale use sirf khiskati hai; kuch nahi hatta.
- Jo item hai hi nahi uski complaint kuch nahi karti.
- Sirf naya item shelf ko zyada bhar sakta hai.

> **Note:** order aakhri moves ka order hai, items ke pehli baar aane ka nahi.

## Hal tak pahuncho

### Example 1: do wali shelf par teen items

`k = 2` lo. Pen becho, phir ink: shelf `pen ink` hai. Ink ki complaint se `ink pen` banta hai. Ab gum becho. Wo back par judta hai, teen items ho jaate hain, isliye front wala ink hatta hai aur shelf `pen gum` hai. Pen bechne par wo peeche jaata hai: `gum pen`.

**Kyun ye example?** complaint aur phir naya item dikhate hain ki dono sire sach mein alag kaam karte hain.

### Brute force

List se bhi ho jaata hai: item ko `remove` karo aur phir `append` ya `insert`. Har ek list par chalta hai, jo 50 items ke liye theek hai aur badi shelf ke liye slow.

### Optimal

`OrderedDict` aisi dictionary hai jo order yaad rakhti hai aur use badalne deti hai. `move_to_end` key ko back par le jaata hai, ya `last=False` se front par. `popitem(last=False)` front key hatata hai. Har ek constant time leta hai, isliye sirf print shelf ke size par nirbhar hai.

## Code likho

Ek `Shelf` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * k) hai aur extra space O(k) hai.

Aam galti: maujood item ke liye `order[item] = True` likhna aur sochna ki wo khisak jaayega; uski jagah wahi rehti hai.

**Jab lookup bhi chahiye aur badalne wala order bhi, to `OrderedDict` lo.**
