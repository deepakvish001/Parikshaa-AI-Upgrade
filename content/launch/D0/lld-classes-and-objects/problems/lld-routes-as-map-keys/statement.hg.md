**`Route` class likho**: ek bus ke stops apne kram mein. Jin do routes ke stops ek jaise aur ek hi kram mein hon wo **ek hi value** hain, isliye ek ke naam par rakha kiraya doosre se bhi mil jaata hai.

- `Route(stops)`: stop ke naamon ki list leta hai, kam se kam ek. Program wahi list doosre routes ke liye phir istemal karta hai, isliye baad mein uske badalne se route nahi badalna chahiye.
- `stops()`: stops kram mein, **ek nayi list** ki tarah. Program ko jo bhi list milti hai use wo khaali kar deta hai.
- `withStop(stop)`: naya `Route` return karta hai jiske ant mein `stop` juda hai. Purana route waisa hi rehta hai.
- `reversed()`: naya `Route` return karta hai jisme stops ulte kram mein hain. Purana route waisa hi rehta hai.

Barabar matlab: utne hi stops, aur har jagah wahi naam. `ab`, `c` barabar nahi hai `a`, `bc` ke, aur route aam taur par apne ulte ke barabar nahi hota. Map ko ye kaise pata chalta hai, wo language par hai:

- Python: `__eq__(other)` aur `__hash__()`; methods ke naam `with_stop` aur `reversed` hain.
- Java: `equals(Object other)` aur `hashCode()`.
- C++: `operator==` aur `size_t hash() const`, jise program ka `unordered_map` istemal karta hai.
- JavaScript: `equals(other)`, aur `key()`, ek text jo barabar routes ke liye ek ho aur baaki sabke liye alag. Program isi ko key banata hai, kyunki `Map` ko objects milana nahi sikhaya ja sakta.

Barabar routes ka hash ek hona chahiye. Alag routes ka hash alag ho sakta hai, zaroori nahi hai.
