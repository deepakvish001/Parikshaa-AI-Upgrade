**`n` seats ki ek row par booking aur release requests sambhalo, aur har `B` request ka jawab batao.** Seats ke numbers `1` se `n` hain, aur shuru me sab khaali hain.

- `B k`: `k` logon ke group ko saath-saath seats chahiye. **Sabse chhote** seat number se shuru hone wali `k` khaali lagataar seats book karo aur wo number batao. Aisa block na ho to kuch book mat karo aur `0` batao.
- `L x k`: `k` seats `x, x + 1, ..., x + k − 1` release karo. Inme se kuch pehle se khaali ho sakti hain.

Function `seatDesk(n, ops)` likho (Python aur C me: `seat_desk`) jo ye jawab kram se lautaye.
