## Samasya

**App ki screens aise rakho ki visit, back aur forward teeno chalein.**

```text
Input   Output
5 1     4
V 4     9
V 9     4
B 1     4
V 4     9
F 5
```

4 aur 9 visit karke ek baar back jao to screen 4 dikhti hai. 4 visit karne se kuch nahi badalta, to forward ab bhi 9 tak jaata hai.

## Samasya samjho

- Screens ek line me hain, aur aap unme se ek par ho.
- Alag screen ka visit aapke aage ka sab kuch badal deta hai.
- Steps history se bahut bade ho sakte hain.

> **Note:** Ek hi screen number line me kai jagah ho sakta hai, isliye positions rakho, set nahi.

## Hal tak pahuncho

### Example 1: chaar screens aur do chhalang

1 par shuru karo aur 2, 3, 4 visit karo. Back 2 position ko 3 se 1 karta hai, screen 2 dikhti hai. Visit 8 se 3 aur 4 kat jaate hain: 1, 2, 8. Forward 1 par 8 hi rehta hai.

**Kyun ye example?** Isme ek se zyada step ki chhalang bhi hai aur naye visit ka kaatna bhi.

### Brute force

Do stacks rakho aur ek-ek screen khiskao. Stack khali hone par rukein to sahi hai, lekin lambi chhalang aage-peeche har baar poori history jitna kaam karti hai.

### Optimal

Ek list aur dikh rahi screen ki position rakho. Back `max(0, at - steps)` hai aur forward `min(last, at + steps)`. Nayi screen ka visit `at` ke baad wala hataata hai aur screen jodta hai.

## Code likho

Ek `ScreenTrail` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:food-app-back-and-forward-run]]

Time complexity O(1) for each operation hai aur extra space O(q) hai.

Aam galti: `steps` baar loop chalana jabki `steps` 10^9 tak hai, ya screen pehle se dikhte hue aage ki screens kaat dena.

**History me chalne se sirf aapki jagah badalti ho, to items nahi, index khiskao.**
