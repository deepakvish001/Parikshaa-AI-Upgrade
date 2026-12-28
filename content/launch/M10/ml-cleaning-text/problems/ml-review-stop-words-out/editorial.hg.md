## Samasya

**Review ke stop words nikaalo, keep list walon ko chhod kar, aur batao ki words ka kitna share bacha.**

```text
Input                         Output
2                             kapda accha nahi bhai
5 kapda accha nahi hai bhai   0.800000
4 hai ka nahi aur             rang
1 nahi                        0.250000
4 rang ka kya hai
3 hai ka kya
0
```

Review `kapda accha nahi hai bhai` mein do stop words hain, `nahi` aur `hai`. Keep list `nahi` ko bacha leti hai, isliye paanch mein se chaar words rehte hain aur share 0.8 hai.

## Samasya samjho

- `keep` ki baat `stop` se upar hai.
- Milaate samay capital letters se farq nahi padta, par jawab mein wo waise hi rehte hain.
- Share har word ko ginta hai, dohraye hue words ko bhi.

> **Note:** Stop words har text ka bada hissa hote hain, isliye unhe nikaalne se aage ki tables kaafi chhoti ho jaati hain. Khatra un chhote words mein hai jinme matlab chhupa hota hai.

## Hal tak pahuncho

### Example 1: chaadar ka ek review

Review `Rang nahi gaya aur AUR kya` hai, stop words `aur nahi kya` aur keep word `nahi`. Sach mein jaane wale words `aur` aur `kya` hain. Bache `Rang nahi gaya`, 6 mein se 3 words, isliye share 0.5 hai.

**Kyun ye example?** Isme chhe hi words mein capital wala stop word, dohraya hua word aur bachaya hua word, teeno hain.

### Brute force

Har word ke liye dono lists par chalo. 20,000 words aur 20,000 stop words par ye 400 million comparisons hain.

### Optimal

Shuru karne se pehle dono lists ko ek banaya ja sakta hai: stop words minus keep words, small letters mein. Set turant bata deta hai ki word andar hai ya nahi. Phir review par ek baar chalna kaafi hai, aur share ek division hai, jisme khaali review ka dhyan rakhna hai.

## Code likho

Input padho, `drop_stop_words` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + s + k) hai aur extra space O(n + s + k) hai.

Aam galti: Jawab mein `w.lower()` rakh dena. Milaane ke liye small letters chahiye, par dukaan ko word waisa chahiye jaisa likha tha.

**Faisla small letters wali copy se karo, return asli word karo.**
