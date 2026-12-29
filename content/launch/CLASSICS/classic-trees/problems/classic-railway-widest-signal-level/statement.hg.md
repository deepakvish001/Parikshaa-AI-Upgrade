**Binary tree ki saari rows me sabse badi width batao.** Row ki **width** uske sabse left node se sabse right node tak ke slots ki ginti hai, dono mila kar; beech ke khaali slots bhi gine jaate hain.

Node `1` root hai. Agar koi node apni row ke slot `p` me hai, to uska left child agli row ke slot `2p` me aur right child slot `2p + 1` me hota hai. Jawab kabhi `2·10^9` se zyada nahi hota, lekin slot numbers khud isse kahin bade ho sakte hain.

Function `widestRow(n, left, right)` likho (Python aur C me: `widest_row`) jo ye width lautaye.
