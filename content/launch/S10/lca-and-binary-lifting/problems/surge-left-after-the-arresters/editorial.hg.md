## Samasya

**Har strike ke liye w par u se pole 1 tak har arrester lagao aur bacha hua print karo.**

```text
Input            Output
5 3              6
1 2 3 4          1
50 7 90 30 100   0
5 80
4 29
3 90
```

80 ka strike 100, 30, 90, 7 aur 50 se is order me milta hai. Us waqt surge se bade sirf 30 aur 7 nahi hain, jisse 20 aur phir 6 bachta hai.

## Samasya samjho

- Surge se badi rating wala arrester kuch nahi karta.
- Surge ke barabar rating use 0 bana deti hai.
- Dono ends ke arresters, pole `u` aur pole `1`, ginte hain.

> **Note:** Order u se substation tak hai aur badla nahi ja sakta: doosre order me mod alag result deta hai.

## Hal tak pahuncho

### Example 1: zyadatar poles skip karna

Ek chain lo jiski ratings door wale pole se station tak 50, 200, 12, 90, 3 hain aur surge 100. Rating 50 kaam karti hai aur 0 bachta hai, to baaki matter nahi karte. Surge 49 ho to pehla kaam 12 karta hai, 1 bachta hai, aur phir koi nahi.

**Kyun ye example?** Isse dikhta hai ki agla kaam ka pole bahut door ho sakta hai, aur aise poles thode hi hote hain.

### Brute force

Substation tak chalo aur har arrester lagao. 30000 poles ki chain aur 20000 strikes par 60 crore steps.

### Optimal

Agar r, s se bada nahi hai, to s mod r, s / 2 se kam hai. Isliye ek strike me lagbhag 30 arresters hi kaam kar sakte hain. Agla dhoondne ke liye upar jaate 2^k poles ke har block ki sabse chhoti rating rakho. Block ki sabse chhoti rating surge se badi ho to use jump kar do. Jahan ruko wahi agla kaam karne wala pole hai. Use lagao, parent par jao aur tab tak dohrao jab tak surge 0 na ho ya pole 1 paar na ho jaye.

## Code likho

Input padho, `surgeLeft` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:surge-left-after-the-arresters-run]]

Time complexity O((n + q · log W) · log n), W is the largest surge hai aur extra space O(n log n) hai.

Aam galti: poore path ki sabse chhoti rating se sirf ek remainder lena.

**Jab har asli badlav value aadhi karta hai, to agla badlav dhoondo aur baaki skip karo.**
