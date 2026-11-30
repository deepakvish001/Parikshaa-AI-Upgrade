Ek row me seats 12 se 20, dono shamil: kitni? 20 − 12 = 8 nahi, balki **9**: 12, 13, …, 20. Ye "fence-post" idea zyaadatar off-by-one bugs ke peechhe hai: 8 metre lambi baad jisme har metre par khamba ho, usme 9 khambe hain.

| Loop | i ki values | Round |
|---|---|---|
| `i = 1; i <= n` | 1 … n | n |
| `i = 1; i < n` | 1 … n − 1 | n − 1 |
| `i = 0; i < n` | 0 … n − 1 | n |
| `i = 0; i <= n` | 0 … n | n + 1 |
| `i = a; i <= b` | a … b | b − a + 1 |

Udaharan 2 seats 12 se 20 ko loop se aur formula `last − first + 1` se ginta hai; dono 9 dete hain.

**Kaise jaanchein:** kisi bhi loop ke liye do sawaal poochho. *Pehli value kya hai?* *Aakhri value kya hai?* Phir sabse chhota input (n = 1, ya first = last) haath se test karo. Off-by-one bugs lagbhag hamesha wahin dikhte hain.
