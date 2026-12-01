**Constructor** object bante waqt chalta hai. Iska naam class ka naam hai aur koi return type nahi, aur ye har field bharta hai, taaki koi object kabhi aadha-adhoora na rahe.

- **C++** **initializer list** use kar sakta hai: `Point(int x, int y) : x(x), y(y) {}`. `x(x)` me bahar wala `x` member hai, andar wala parameter. `const` aur reference members sirf isi tarah set hote hain.
- **Java** fields body me set karta hai: `this.x = x;`.

**`this`** wo object hai jis par method bulaya gaya: C++ me pointer (`this->x`), Java me reference (`this.x`). Iski zaroorat tab hai jab parameter ka naam field jaisa ho.

**Instance ya static.** Har object ke paas **instance** field ki apni copy hoti hai. **Static** field ki theek 1 copy hoti hai, poori class ki saanjhi: C++ me `Point::created`, Java me `Point.created`. Static method ke paas `this` nahi hota, to wo bina object `x` use nahi kar sakta; isi wajah se Java me `static main` se bulaaye methods bhi `static` hote hain.

**Hal kiya udaharan 1: constructor, `this` aur static counter wala Point.** p = (3, 4); q = `p.moved(2, 1)`, constructor se bana naya point (5, 5), jabki p waisa hi rehta hai; r = (−6, 8). Squared distances 25, 50 aur 100 hain, aur counter 3 kehta hai: constructor 3 baar chala, ek baar `moved` ke andar.

> **Note:** C++ me `dist2()` ke baad `const` vaada karta hai ki object nahi badlega; `const Point&` par sirf aise methods bulaaye ja sakte hain. `1LL *` `x * x` ko `int` me overflow hone se bachata hai.
