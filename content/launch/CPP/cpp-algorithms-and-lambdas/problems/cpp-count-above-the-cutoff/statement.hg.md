School ke paas `n` students ke marks hain aur board par ek cutoff likha hai. Teacher board baar baar badalti hai. Kabhi kabhi wo ek **checker** banati hai, jise board ka wo number yaad rakhna hai jo **uske bante waqt** tha, board baad mein kitna bhi badle.

**Do functions likho.**
`auto makeAboveTest(const int& board)` ek lambda return kare jo ek `int` le aur `true` de jab wo us cutoff se **strictly bada** ho jo lambda bante waqt board par tha.
`int countAbove(const vector<int>& marks, const Test& test)` batata hai ki kitne marks `test` pass karte hain.

Board aur checkers program rakhta hai. Checkers banne ke order mein `1, 2, 3, ...` number paate hain.
