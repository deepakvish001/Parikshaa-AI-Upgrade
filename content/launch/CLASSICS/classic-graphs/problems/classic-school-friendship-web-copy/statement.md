A school draws its friendship web for a project. Every student is a **node** with a number `val` and a list `neighbors` of friend nodes. Friendship goes both ways, and everyone is connected to student `1` through some chain of friends. The class wants to experiment on the web, but the original must stay safe.

You get the node of student `1`. **Return a deep copy of the whole web**: brand new nodes with the same numbers and the same friendships, and return the new node of student `1`. No node of your copy may be, or point to, an original node.

Write the function `cloneGraph(node)` (in Python and C: `clone_graph`). The code that builds the web, checks your copy and prints it is already given.
