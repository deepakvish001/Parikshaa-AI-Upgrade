You get the node of student `1` in a friendship graph. **Return a deep copy of the whole graph**: brand new nodes with the same numbers and the same friendships, and return the new node of student `1`. No node of your copy may be, or point to, an original node.

Every node has a number `val` and a list `neighbors` of friend nodes. Friendship goes both ways, and everyone is connected to student `1` through some chain of friends.

Write the function `cloneGraph(node)` (in Python and C: `clone_graph`). The code that builds the graph, checks your copy and prints it is already given.
