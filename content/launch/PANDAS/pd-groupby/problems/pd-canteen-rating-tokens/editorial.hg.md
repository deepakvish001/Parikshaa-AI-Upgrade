## Samasya

**Har counter ke saare tokens aur sirf rating wale tokens kaise ginein?**

```text
Input    Output
1        2
5        dal 3 2 4.50
dal 4    roti 2 0 NaN
roti -
dal -
dal 5
roti -
```

`dal` ke teen token hain, 4, khali aur 5. To 3 serve hue, 2 rated, aur 4 aur 5 ka mean 4.50. `roti` ke dono token khali hain, isliye uska average missing hai.

## Samasya samjho

- Khali token bhi serve to hua tha.
- Khali matlab zero rating nahi; wo kuch nahi kehta.

> **Note:** jis counter ko kisi ne rate nahi kiya uski row bhi aati hai.

## Hal tak pahuncho

### Example 1: do ratings ke beech ek khali

Ek counter ke tokens hain 2, khali, 3. `size` ko teen rows dikhti hain. `count` ko do values. Mean 2 aur 3 jod kar 2 se bhaag deta hai, yaani 2.50. Khali ko 0 maante to 5 bata 3 aata.

**Kyun ye example?** isse dikhta hai ki laaparwah jawab teeno numbers mein kaise alag hota hai.

### Brute force

Har counter ke saare tokens ki list rakho. Uski length served hai; khali hata do to bachi length rated hai, aur unka sum average deta hai. Sahi hai, par har summary haath se likhni padti hai.

### Optimal

`counter` par group karo aur `agg` se `stars` column par teen cheezein maango. `size` group ki rows ginta hai, unme kuch bhi ho. `count` sirf maujood values ginta hai. `mean` wahi maujood values leta hai, aur ek bhi na ho to missing value deta hai, jo yahan ka rule hi hai.

## Code likho

Input padho, `rating_sheet` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: served tokens ke liye `count` use karna, jo chupke se har khali token gira deta hai, ya mean se pehle khali ko 0 bharna.

**`size` rows ke liye hai, `count` values ke liye.**
