**`WaterTank` class likho**: ek tanki jo jaanti hai ki usme kitna paani hai aur batati hai ki sach mein kitna paani hila.

- `WaterTank(capacity)`: nayi tanki jisme `capacity` litre aa sakta hai. Shuru mein khaali hoti hai.
- `fill(litres)`: paani daalta hai. Jagah kam ho to tanki utna leti hai jitna aa sake, baaki nahi leti. Return karta hai **jitne litre sach mein andar gaye**.
- `drain(litres)`: paani nikaalta hai. Paani kam ho to jitna hai sab nikal jaata hai. Return karta hai **jitne litre sach mein bahar aaye**.
- `level()`: abhi tanki mein kitne litre hain.
- `space()`: abhi aur kitne litre aa sakte hain.

`litres` poora number hai, `0` ya zyada. Jis call se kuch na hile wo `0` return karti hai aur kuch nahi badalti.

Tumhari class ke aas paas ke program ke paas ek saath kai tankiyan hain, aur har ek ka apna paani hai. Wo ek tanki se doosri mein paani bhi daalta hai. Iske liye wo pehli tanki par `drain` call karta hai, jo number return hua use doosri ke `fill` ko deta hai, aur jo doosri ne nahi liya use `fill` se wapas daal deta hai. Isliye return hone wale number sach hone chahiye, warna paani hawa se aa jaayega.
