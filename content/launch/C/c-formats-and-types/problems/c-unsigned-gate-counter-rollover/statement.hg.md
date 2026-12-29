32-bit unsigned number rakhne wale counter ke liye **function `count_gate` likho**, jo `0` se `4294967295` tak jaata hai:

`void count_gate(uint32_t start, const uint32_t *group, int n, uint32_t *shown, int *turns, uint64_t *people)`

`4294967295` ke baad ek aur aadmi aaye to counter phir `0` dikhata hai aur ginta rehta hai. Shuru mein wo `start` dikhata hai; phir `n` groups nikalte hain.

`*shown` mein ant mein dikhne wala number, `*turns` mein counter kitni baar `4294967295` paar karke `0` par laut aaya, aur `*people` mein nikle logon ki asli ginti rakho (`start` ki value nahi ginni).

Aas paas ka program numbers padhta hai aur tumhare teeno results print karta hai.
