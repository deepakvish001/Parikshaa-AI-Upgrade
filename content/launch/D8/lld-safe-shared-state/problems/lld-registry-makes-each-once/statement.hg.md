**`ServiceRegistry` class likho**: ye naam se services deti hai aur har service tabhi banati hai jab koi pehli baar maange.

`Service` class aur `Maker` interface diye hue hain. `make(key)` nayi service banata hai; wo slow hai, aur `IllegalStateException` throw kar sakta hai.

- `ServiceRegistry(Maker maker)`: khaali shuru hoti hai. Abhi kuch nahi bana.
- `Service get(String key)`: is key ki service return karta hai. Agar nahi hai to maker banata hai, registry rakh leti hai, aur baad ka har `get` wahi object deta hai.
- `boolean forget(String key)`: rakhi hui service hata deta hai, taaki agla `get` nayi banaye. Is key ki service rakhi na ho to `false` deta hai.
- `int size()`: abhi kitni services rakhi hain.

Ye sach rehna chahiye:

- Jab kai threads ek hi nayi key saath maangein, to maker **ek baar** call hota hai aur sabko **wahi** object milta hai. Wo uske taiyaar hone tak wait karte hain.
- Do **alag** keys do threads maangein to wo hamesha ek hi waqt banti hain: koi doosri ka wait nahi karti. Program ye naamon ki kai jodiyon se check karta hai.
- Jab maker throw kare, `get` wahi exception apne caller tak jaane deta hai. Kuch rakha nahi jaata, aur us key ka agla `get` maker ko phir call karta hai.

Program kisi key ko bante waqt forget nahi karta. Jis key ka maker throw karta hai use sirf ek thread maangta hai.
