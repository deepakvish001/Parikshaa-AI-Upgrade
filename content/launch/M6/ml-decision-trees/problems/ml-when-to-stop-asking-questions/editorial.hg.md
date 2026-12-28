## Samasya

**Har dher ke liye paanch mein se pehla rule batao jo use rokta hai, ya 0, aur nikalo ki uska sawaal poori dukaan ki kitni madad karega.**

```text
Input                          Output
1                              0 0.150000
5 40 3 6 2 0.1000              5 0.025000
0 40 10 0.5000 0.2000 0.4000   4 0.040000
1 10 4 0.5000 0.2500 0.5000    2 0.005000
2 12 1 0.5000 0.0000 0.4000    1 0.000000
3 5 1 0.2000 0.0000 0.2000
3 8 4 0.0000 0.0000 0.0000
```

Dher 0 saare rules paar karta hai. Dher 1 ka fall apne andar 0.1 hai, par usme 40 mein se 10 bills hain, isliye asli fall 0.025 hai.

## Samasya samjho

- Rules ka ek kram hai, aur sabse chhota number jeetta hai.
- Depth `max_depth` ke barabar ho to rukna hai, par rows `min_rows` ke barabar hon to nahi.
- Fall har dher ka chahiye, ruke hue dher ka bhi.

> **Note:** Aisi limits tree ko jaldi rokti hain. Doosra tareeka hai use badhne dena aur baad mein kaatna; kamzor sawaal ke baad strong sawaal aa sakta hai, jo jaldi rukne par kabhi nahi dikhta.

## Hal tak pahuncho

### Example 1: 50 mein se 20 bills ka ek dher

Mix 0.48 hai. Sawaal 5 bills ko left bhejta hai jinka mix 0 hai aur 15 ko right jinka mix 0.32 hai. Sawaal ke baad mix 0.25 guna 0 plus 0.75 guna 0.32 hai, yaani 0.24. Dher ke andar fall 0.24 hai, aur dukaan ke liye uska 20/50: 0.096. Sabse chhota fall 0.1 ho to dher wajah 5 se rukta hai.

**Kyun ye example?** Dher ke andar sawaal mix ko aadha kar deta hai, phir bhi dukaan ko bahut kam milta hai.

### Brute force

Dheron par ek ek karke `if` aur `elif` ki chain se chalo. Ye sahi hai, par har dher mein kai dheeme Python steps lagte hain.

### Optimal

Saare dheron ka fall array ke hisaab se nikalo: har hissa dher mein apne hisse se, aur result dukaan mein dher ke hisse se tolo. Phir True aur False ke paanch arrays banao. Diye gaye kram mein pehla sach wala hi wajah hai; `np.select` theek yahi karta hai aur jahan sab false hain wahan 0 deta hai.

## Code likho

Input padho, `why_stop` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m) hai aur extra space O(m) hai.

Aam galti: Wajah ko 1 se 5 ke kram mein ek doosre ke upar likhna. Tab aakhri sach rule bachta hai, pehla nahi.

**Hisson ko dher se tolo, dher ko dukaan se, aur pehle sach rule ko bolne do.**
