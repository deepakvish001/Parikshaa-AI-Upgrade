Railway station ke gate par ek purana counter hai jo 32-bit unsigned number rakhta hai, `0` se `4294967295` tak. `4294967295` ke baad ek aur aadmi aaye to wo phir `0` dikhata hai aur ginta rehta hai.

Subah counter `start` dikhata hai. Phir `n` groups ek ke baad ek gate se nikalte hain.

**Function `count_gate` likho**:

`void count_gate(uint32_t start, const uint32_t *group, int n, uint32_t *shown, int *turns, uint64_t *people)`

Ise `*shown` mein ant mein counter par dikhne wala number, `*turns` mein counter kitni baar `4294967295` paar karke `0` par laut aaya, aur `*people` mein gate se nikle logon ki asli ginti rakhni hai (`start` ki value nahi ginni).

Aas paas ka program numbers padhta hai aur tumhare teeno results print karta hai.
