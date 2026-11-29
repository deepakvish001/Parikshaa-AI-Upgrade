**Constructor** ek khaas method hai jo object bante waqt chalta hai. Iska naam class ka naam hota hai aur koi return type nahi hota. Iska kaam har field bharna hai, taaki koi object kabhi aadha-adhoora na rahe.

- **C++** fields ko **initializer list** se bhar sakta hai: `Point(int x, int y) : x(x), y(y) {}`. Colon ke baad wala hissa body chalne se pehle har member set kar deta hai. `x(x)` me bahar wala `x` member hai aur andar wala `x` parameter. `const` member ya reference member sirf isi tarah set ho sakta hai.
- **Java** fields ko body me set karta hai: `this.x = x;`.

**`this`** ka matlab hai "wo object jis par ye method bulaya gaya". C++ me ye pointer hai, to `this->x` likhte ho. Java me ye reference hai, to `this.x` likhte ho. Iski zaroorat tab padti hai jab parameter ka naam field jaisa ho; warna saada `x` pehle se field hi hai.

**Instance ya static.** Har object ko **instance** field ki apni copy milti hai: p aur q dono ka apna `x` hai. **Static** field khud class ka hota hai. Uski theek 1 copy hoti hai, sab objects ki saanjhi, aur tum use class ke naam se pakadte ho: C++ me `Point::created`, Java me `Point.created`. Static method ke paas `this` nahi hota, isliye wo bina object diye `x` ko chhoo nahi sakta. Isi wajah se Java me `static main` se bulaaye jaane wale methods bhi `static` hone chahiye.

**Hal kiya udaharan 1: constructor, `this` aur static counter wala Point.** Program p = (3, 4) banata hai, phir q = `p.moved(2, 1)` aur r = (−6, 8). `moved` p ko nahi badalta: wo constructor se naya point (5, 5) banata hai. Squared distances hain 9 + 16 = 25, 25 + 25 = 50 aur 36 + 64 = 100. Counter 3 batata hai, kyunki constructor 3 baar chala, ek baar `moved` ke andar.

> **Note:** C++ me `dist2()` aur `moved()` ke aakhir me `const` hai. Ye shabd vaada karta hai ki method object nahi badlega, aur `const Point&` par sirf aise methods bulaaye ja sakte hain. `1LL *` products ko 64-bit banata hai: x lagbhag 10^5 ho to `x * x` `int` me overflow karega.
