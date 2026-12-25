Ek kisan mela board par `n` scores dikhata hai, ek `int` array mein, positions `0` se `n - 1`. Board kabhi bada nahi hota. **Ye teen functions likho.**

- `void insert_cells(int *score, int n, int p, int k, int v)`: position `p` se aage ke scores `k` jagah right khisakte hain, aur khaali hui `k` jagahon mein value `v` aati hai. End ke bahar dhakele gaye scores kho jaate hain.
- `void delete_cells(int *score, int n, int p, int k, int v)`: position `p` se `k` scores hat jaate hain, baad wale left khisakte hain, aur end mein khaali hui jagahon mein `v` aata hai.
- `void copy_cells(int *score, int from, int to, int len)`: `from` se shuru hone wale `len` scores `to` se shuru karke copy hote hain. Result aisa ho jaise pehle sab padhe gaye aur phir likhe gaye; dono blocks overlap kar sakte hain.

Pehle do mein `k` `n - p` se bada ho sakta hai: tab `p` se aage har jagah `v` aata hai. `main` likha hua hai aur board ke bahar likhne par `overflow` batata hai.
