A post office counts letters waiting for each address. An address is `struct Address { string street; int house; };`. People write street names any way they like, so two addresses are **the same** when the house numbers are equal and the street names are equal **ignoring capital and small letters**.

**Write `struct AddressHash` and `struct AddressEq`** so that the program can use `unordered_map<Address, int, AddressHash, AddressEq>` and `unordered_set<Address, AddressHash, AddressEq>`. `AddressHash` gives a `size_t` for an address; `AddressEq` says whether two addresses are the same.

The program around them is written for you. It counts the letters, hands them over, and remembers which addresses got a delivery.
