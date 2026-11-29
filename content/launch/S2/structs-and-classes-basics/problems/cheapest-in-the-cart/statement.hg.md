Diwali se do din pehle, Neha ghar ke liye cheezein apne online shopping cart me daalti hai. Cart ka har item ek **naam** aur rupees me ek **price** hai. Kuch items kuch hi rupees ke hain; ek bada appliance bahut mehenga ho sakta hai, `10^9` tak.

App me ek "cheapest first" badge hai, aur Neha use jaanchna chahti hai.

Tumhe cart ke `n` items milte hain. Har item ek record hai jisme do fields hain: naam aur price.

**Sabse saste item ka naam aur price print karo.**

Agar do ya zyada items ki sabse kam price barabar ho, to jo cart me **pehle** aata hai use print karo.

Har item ko ek record ki tarah rakho: C++ me `struct Item`, Java me `static class Item`. Phir ek function likho:

- `cheapestIndex(cart)` items ki list leta hai aur sabse saste item ka **index** lautata hai.

Starter code input ko list me pehle se padh leta hai, aur jo index tum lautaoge us item ka naam aur price print karta hai.
