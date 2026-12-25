## Samasya

**Rack full ya khaali ho to queue methods ke dono pariwaar mein kya fark hai?**

```text
Input           Output
1 2 4           true
add 1 book      false
offer 1 shoes   book
peek 1          NoSuchElementException
remove 2        1 0
```

Rack 1 mein ek hi parcel ki jagah hai, to doosre ko `false` se mana kiya jaata hai. Rack 2 mein kuch nahi, to `remove` parcel de hi nahi sakta aur throw karta hai.

## Samasya samjho

- `add`, `remove` aur `element` failure ko throw karke batate hain.
- `offer`, `poll` aur `peek` ise return value se batate hain.

> **Note:** mana kiya gaya parcel rack mein kabhi nahi jaata.

## Hal tak pahuncho

### Example 1: ek chhota rack

`cap` 1 wale rack par `add soap` `true` deta hai. `add rope` `IllegalStateException` throw karta hai. `poll` `soap` return karta hai. Doosra `poll` `null` deta hai, jabki usi waqt `remove` `NoSuchElementException` throw karta.

**Kyun ye example?** ek hi haalat mein do alag jawab milte hain, sirf method ke hisaab se.

### Brute force

Ek `ArrayList` rakho, size ko `cap` se compare karo aur har khaali case `if` se likho. Chalta hai, par `remove(0)` bache hue har parcel ko khiskata hai, aur kaunsa method throw karta hai ye gadbad hona aasaan hai.

### Optimal

`ArrayDeque` mein `remove`, `poll`, `element` aur `peek` pehle se isi behaviour ke saath hain, to har ek ek line ka hai. Iski koi size limit nahi, isliye `offer` `size() >= cap` check karke `false` deta hai. `add` `offer` call karta hai aur `false` milne par `IllegalStateException` throw karta hai, to capacity ka rule ek hi jagah likha hai.

## Code likho

Ek `Rack` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(cap) hai.

Aam galti: `element` ki jagah `peek` ya `poll` ki jagah `remove` lagana: jab tak rack khaali na ho, dono ek jaise dikhte hain.

**add, remove, element throw karte hain; offer, poll, peek jawab dete hain.**
