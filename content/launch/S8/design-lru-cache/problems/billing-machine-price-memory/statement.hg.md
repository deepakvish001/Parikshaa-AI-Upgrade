Total size se limited aisa cache design karo jo sabse purane use wale items hataye.

Memory me kul `space` units aate hain, aur har item apne hisaab se units leta hai.

- `save(item, price, size)`: item ko uske price aur size ke saath rakho. Pehle se rakha ho to purana price aur size badal do. Item abhi use hua gina jaata hai. Phir, **jab tak kul size `space` se zyada hai**, wo item hatao jo sabse lambe time se use nahi hua. Kitne items hataye, wo lautao.
- `lookUp(item)`: item ka price lautao, ya wo rakha na ho to `-1`. Safal lookUp bhi use gina jaata hai.

Ek item ka size kabhi `space` se zyada nahi hota, isliye abhi save hua item kabhi nahi hatta.

**Class `PriceMemory` likho**, constructor `PriceMemory(space)` aur ye do methods ke saath, har ek saare operations par average O(1) time me. Python aur C me naam `save` aur `look_up` hain (C: `memory_new`, `memory_save`, `memory_look_up`).
