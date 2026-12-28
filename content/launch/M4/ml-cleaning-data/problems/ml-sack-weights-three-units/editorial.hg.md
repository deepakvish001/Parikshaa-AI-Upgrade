## Samasya

**Har entry ko kilogram mein badlo, aur gayab unit ka andaaza item ke aam weight se lagao.**

```text
Input                        Output
2                            80.000000 0.500000 48.000000 60.000000
4 3 2                        2 1 0 2
1.000 0.001 40.000           0.700000
50.000 1.000                 1
2.000 500.000 48.000 1.500
2 -1 -1 -1
0 1 0 0
1 2 1
1.000 0.001
2.000
700.000
-1
0
```

Bina unit wala 500 ya to 500 kg hai, ya 0.5 kg, ya 20,000 kg. Item aam taur par 1 kg ka hai, isliye 0.5 kg sabse paas hai: 2 guna door.

## Samasya samjho

- Likha hua unit maana jaata hai, chahe weight ajeeb lage.
- Paas hona ratio se dekha jaata hai: aadha aur dugna barabar door hain.
- Doosra array batata hai ki kaunsa unit laga, taaki andaaza baad mein jaancha ja sake.

> **Note:** Seedha ghatana chhote weights ka saath deta hai. Koi weight 50 kg se 50 kg se zyada neeche nahi ja sakta, par galat unit use hazaaron kilogram upar le ja sakta hai.

## Hal tak pahuncho

### Example 1: number 3

Aam weight 50 kg, units kg, gram aur 40 kg wala maund. Number 3 ya to 3 kg hai, ya 0.003 kg, ya 120 kg. `far` values 16.67, 16,666.67 aur 2.4 hain, isliye ye maund tha: 120 kg.

**Kyun ye example?** Ghatane se 3 kg, 47 door hai aur 120 kg, 70 door, isliye doosra niyam galat chunta.

### Brute force

Bina unit wali har entry ke liye saare units aazmao aur sabse achha yaad rakho. 20,000 entries aur 6 units par ye 120,000 steps hain, isliye chal jaata hai; arrays yahi kaam bina loop ke karte hain.

### Optimal

Aisi table banao jisme har entry ki ek row aur har unit ka ek column ho: weight guna factor, bhaag item ka aam weight. Har value aur uske ulte mein se bada lo. Har row mein jo sabse chhote se tie kare use mark karo aur pehla mark lo. Ye unit sirf wahan lagao jahan likha hua -1 hai, phir factor se ek baar guna karo.

## Code likho

Input padho, `weights_in_kg` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · u) hai aur extra space O(n · u) hai.

Aam galti: Seedha `factor[unit]` likh dena. -1 par wo aakhri factor deta hai aur koi error nahi aata.

**Jo likha hai use lo, sirf gayab cheez ka andaaza lagao, aur andaaze ka record rakho.**
