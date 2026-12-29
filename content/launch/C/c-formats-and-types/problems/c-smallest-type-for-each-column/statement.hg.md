**Function `int pick_type(const int64_t *v, int k)` likho.** Ye program ki table `types` mein us **pehle type** ki position (0 se) return karta hai **jisme column ke saare `k` numbers aa jaayein**.

Allowed types, isi order mein: `u8`, `i8`, `u16`, `i16`, `u32`, `i32`, `i64`. Ye C ke `uint8_t`, `int8_t`, `uint16_t`, `int16_t`, `uint32_t`, `int32_t` aur `int64_t` hain.

`m` columns hain, aur ek column ke saare numbers **ek hi** type mein rakhe jaate hain. Program har column padhta hai, tumhara function call karta hai, aur type ka naam aur column ko lagne wale bytes (`k` guna type ka size) print karta hai. Ant mein saare columns ke bytes milakar print karta hai.
