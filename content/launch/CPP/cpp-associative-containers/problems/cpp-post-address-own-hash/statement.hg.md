Hash containers addresses ko letter case ignore karke match karein, aisa banao. Address hai `struct Address { string street; int house; };`. Do address **same** tab hain jab house number barabar ho aur street ke naam **capital-small ignore karke** barabar hon.

**`struct AddressHash` aur `struct AddressEq` likho** taaki program `unordered_map<Address, int, AddressHash, AddressEq>` aur `unordered_set<Address, AddressHash, AddressEq>` use kar sake. `AddressHash` address ke liye ek `size_t` deta hai; `AddressEq` batata hai ki do address same hain ya nahi.

Baaki program likha hua hai. Wo chitthiyan ginta hai, deta hai, aur yaad rakhta hai ki kis address par delivery hui.
