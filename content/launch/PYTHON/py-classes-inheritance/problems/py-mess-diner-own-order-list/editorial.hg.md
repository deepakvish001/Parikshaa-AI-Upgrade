## Samasya

**Aisi record class kaise likhein jisme har object ki list nayi ho?**

```text
Input      Output
5          Diner(name='anu', plan='veg', orders=[30]) 30
new anu    Diner(name='ravi', plan='veg', orders=[]) 0
new ravi
add 1 30
show 1
show 2
```

`add 1 30` sirf diner 1 ki list badalta hai. Diner 2 apni khaali list ke saath bana tha.

## Samasya samjho

- Fields ka order tay karta hai ki position se di gayi value kis field mein jaayegi.
- `==` teeno fields compare karta hai.
- Program jo list deta hai wahi use hoti hai.

> **Note:** `replace` naya object banata hai; program use list ki copy deta hai.

## Hal tak pahuncho

### Example 1: do dost, ek bhookha

`Diner("tia")` aur `Diner("tia")` banao. Do alag objects hain, par barabar hain. Pehle mein 20 jodo. Uski list `[20]` hai aur doosre ki abhi bhi `[]`, to ab barabar nahi.

**Kyun ye example?** saanjhi list dono ko badal deti aur dono barabar hi rehte.

### Brute force

Aam class mein `__init__`, `__repr__` aur `__eq__` haath se likho, list ka default `None` rakh kar. Chalta hai, par har naya field teen jagah jodna padta hai.

### Optimal

Class par `@dataclass` lagao aur fields ko order mein annotate karo. `"veg"` jaisi saadi value default ho sakti hai. List nahi: dataclass `orders: list = []` mana karti hai, kyunki ek hi list sab objects ki ho jaati. `field(default_factory=list)` har naye diner ke liye `list` call karta hai. Phir decorator constructor, print ka roop aur equality likh deta hai.

## Code likho

Ek `Diner` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * L) hai aur extra space O(q * L) hai.

Aam galti: annotation chhod dena, jaise `orders = []`; wo class attribute hai jo sab share karte hain, field nahi.

**Mutable default ko factory chahiye.**
