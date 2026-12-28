## Samasya

**Gino ki truth aur guess ki har jodi mein kitne patte girte hain.**

```text
Input               Output
1                   4 1
9                   2 2
1 0 1 0 0 1 0 0 1
1 0 0 0 1 1 0 0 0
```

Paanch swasth patton mein se app chaar ko swasth aur ek ko beemar kehta hai, isliye pehli row 4 1 hai. Chaar beemar patton mein se do chhootte hain aur do pakde jaate hain, isliye doosri row 2 2 hai.

## Samasya samjho

- Row number sach hai aur column number guess hai.
- Chaaron ginti ka jod hamesha `n` hota hai, kyunki har patta theek ek dabbe mein girta hai.
- Khaali dabba bhi asli jawab hai: usme 0 hota hai.

> **Note:** Dono tarah ki galtiyan barabar nahi hain. Jhootha alarm thodi dawa barbaad karta hai. Chhoota hua beemar patta poore khet mein beemari phaila sakta hai.

## Hal tak pahuncho

### Example 1: chhe patton ki ek tray

Truth 0 1 1 0 1 0 hai aur guess 0 1 0 1 1 0 hai. Patte 1 aur 6 swasth hain aur swasth kahe gaye: 2. Patta 4 jhootha alarm hai: 1. Patta 3 chhoot gaya: 1. Patte 2 aur 5 pakde gaye: 2. Rows 2 1 aur 1 2 hain, aur total 6 hai.

**Kyun ye example?** Har dabbe mein kam se kam ek patta aata hai, isliye dikhta hai ki kaunsa kahan jaata hai.

### Brute force

Loop se patton par chalo aur sahi dabbe mein 1 jodo. Ye sahi hai, par Python ka loop har patte ke liye ek dheema step leta hai.

### Optimal

Saare patton se ek saath ek sawaal poochho. Mask `truth == 1` beemar patte dikhata hai aur `guess == 0` wo jinhe swasth kaha gaya. `&` se judkar ye chhoote hue patte dikhate hain, aur sum unhe gin leta hai. Baaki teen jodiyon ke liye bhi yahi karo, aur chaaron sum 2 by 2 array mein rakho.

## Code likho

Input padho, `leaf_table` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Rows aur columns ulta kar dena. Diagonal sahi rehta hai, isliye table theek lagti hai, par chhoote hue aur jhoothe alarm jagah badal lete hain.

**Ek mask truth ka, ek guess ka, dono ko jodo, phir gino.**
