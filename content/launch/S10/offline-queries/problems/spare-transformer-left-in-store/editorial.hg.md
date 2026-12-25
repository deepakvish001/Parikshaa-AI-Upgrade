## Samasya

**Har din aur need ke liye sabse chhoti maujood capacity batao jo need se kam na ho.**

```text
Input          Output
4 3            25
25 63 16 100   25
5 3 9 2        -1
3 20
1 20
4 70
```

Din 3 par din 2 aur 3 wale transformers ja chuke. 25 (din 5) aur 16 (din 9) bachte hain, to need 20 ko 25 milta hai. Din 4 par 70 ya usse badi koi capacity nahi bachi.

## Samasya samjho

- Transformer kisi din tabhi maujood hai jab `day < d_i`.
- Sawaal sirf dekhte hain; kuch nikaalte nahi.
- Output input ke kram me hota hai, chahe tum kisi aur kram me kaam karo.

> **Note:** Kahin nahi likha ki sawaal din ke kram me aate hain. Par print karne se pehle sab pata hain, isliye unhe sort kar sakte ho.

## Hal tak pahuncho

### Example 1: teen size jo ek ek karke jaate hain

Capacities 4, 6, 9 lo jo din 8, 3, 5 ko jaati hain, aur need 5. Din 1 par jawab 6. Din 3 par 6 ja chuka, to position 1, position 2 par point karti hai aur jawab 9. Din 5 par 9 bhi jaata hai aur jawab -1.

**Kyun ye example?** Isse dikhta hai ki removals jama hote hain, aur ek jump ko kai phaandne padte hain.

### Brute force

30000 sawaalon me har ek ke liye 30000 transformers dekho. Ye 900 million checks hain.

### Optimal

Transformers ko capacity se aur sawaalon ko din se sort karo. Din aage badhne par transformers sirf hatte hain. Hati position agli par point karti hai. Sawaal ke liye need par binary search karo, phir pointers se pehli maujood position tak jao, raaste me path chhota karte hue.

## Code likho

Input padho, `spareSizes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:spare-transformer-left-in-stor-run]]

Time complexity O((n + q) log(n + q)) hai aur extra space O(n + q) hai.

Aam galti: "gone" ke liye `d_i < day` likhna. Transformer din `d_i` ko hi bahar ho chuka hota hai.

**Jab sawaal kuch badalte nahi, to wo kram chuno jisme updates ek hi disha me hon.**
