**Ek class `PdfShelf` likho jo school ke report PDFs memory me rakhe, kabhi `budget` bytes se zyada na le, aur jo PDF sabse lambe samay se use nahi hui, usko pehle jaane de.**

Program ek `PdfShelf(budget)` banata hai. Har PDF ka ek naam, bytes me size aur ek copy hoti hai (chhota text jo uske content ki jagah hai).

- `get(name)` is naam ki rakhi hui copy lautata hai, ya `None`. Jis `get` ko PDF mil jaaye wo us PDF ka **use** gina jaata hai. Jis `get` ko kuch na mile wo kuch nahi badalta.
- `put(name, size, copy)` PDF ko rakhta hai aur ye bhi uska use gina jaata hai. Wo un naamon ki list lautata hai jinhe use **evict** karna pada, jis kram me wo gaye. Wo is kram me kaam karta hai:
  1. Agar naam pehle se hai, to uski purani copy hat jaati hai aur uske bytes phir khaali ho jaate hain. Ye eviction nahi hai; ye naam list me nahi aata.
  2. Agar `size` poore `budget` se bada hai, to naya PDF rakha nahi jaata, koi evict nahi hota, aur jawab `[]` hai. Purani copy hati hi rehti hai, kyunki wo out of date hai.
  3. Warna PDFs evict hote hain, har baar wo jiska aakhri use sabse purana hai, jab tak naya fit na ho jaaye. Fit hote hi ruk jao. Phir naya rakha jaata hai.
- `used()` abhi rakhe hue sizes ka jod lautata hai. Ye kisi PDF ka use nahi hai.

Shelf poore `budget` bytes tak bhar sakti hai.

**Java, C++ aur JavaScript me.**

- `None` ki jagah `get` Java aur JavaScript me `null` lautata hai, aur C++ me `nullopt` (type `optional<string>`).
- `put` Java me `List<String>`, C++ me `vector<string>` aur JavaScript me array lautata hai; `[]` matlab khaali list.
- Bytes Java me `long` aur C++ me `long long` hain.
