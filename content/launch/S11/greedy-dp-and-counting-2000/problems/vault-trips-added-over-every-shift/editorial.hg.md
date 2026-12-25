## Samasya

**Saari shifts me vault tak aur vault se dhoya gaya paisa jodo.**

```text
Input    Output
3 5      14
4 3 -6
```

Chhe shifts 0, 2, 3, 0, 3 aur 6 dhoti hain, jinka jod 14 hai.

## Samasya samjho

- Har shift khaali drawer se shuru hoti hai.
- Dono taraf ke trips positive amount gine jaate hain.
- Aakhri total modulo `1000000007` print hota hai.

> **Note:** `l` se shuru hone wali shift ka customer `i` par hua trip `l` wali har us shift ka hai jo `i` ya uske baad khatam ho, yaani `n − i + 1` shifts.

## Hal tak pahuncho

### Example 1: do shifts jo milti hain

`c = 3` aur changes 2, 2, −1 lo. Customer 1 wali shift me 2 hai, phir 1 vault le jaakar 3. Customer 2 wali shift me pehle customer ke baad 2 hai. Phir dono 1 ghatkar 2 aur 1 ho jaati hain, aur nayi shift 0 se shuru hokar 1 laati hai. To customer 2 par 1 aur customer 3 par 1 ka trip hai.

**Kyun ye example?** Isme dono tarah ke trips aur limit ko chhoota drawer dikhta hai.

### Brute force

Har shift alag chalao. 70000 customers par karib 2.4 billion steps.

### Optimal

Shuru ho chuki saari shifts ko saath aage badhao. Customer `i` se pehle 0 wala naya drawer jodo. Phir saare drawer same amount se badalte hain, to unka order kabhi nahi badalta: unhe saanjhe offset ke saath sorted rakho. Sirf sabse bade `c` paar kar sakte hain aur sirf sabse chhote 0 se neeche ja sakte hain. Unhe nikaalo, unke trips jodo, aur total count ke saath ek group banakar wapas daalo. Har nikaalna groups ko milata hai, isliye kaam linear hai. Step `i` ke trips ko `n − i + 1` se guna karo.

## Code likho

Input padho, `totalCarried` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:vault-trips-added-over-every-s-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: sirf shift ka total dekhna. Drawer beech me overflow ho kar phir khaali bhi ho sakta hai.

**Kai simulations same limits par clamp hon to wo mil jaati hain: unhe count wale groups me chalao.**
